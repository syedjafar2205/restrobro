import { Injectable, BadRequestException } from '@nestjs/common';
import { IntegrationStatus } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import {
  decryptSecret,
  encryptSecret,
} from '../../integration-hub/secret-box';

const PROVIDER = 'whatsapp_cloud';

export interface WhatsappConfigDto {
  enabled: boolean;
  phoneNumberId?: string;
  ownerPhone?: string;
  accessToken?: string;
}

interface StoredConfig {
  ownerPhone?: string;
}

function sanitizePhone(phone: string | undefined | null): string {
  const digits = String(phone ?? '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

function formatINR(amount: number): string {
  return `₹${Math.round(amount || 0).toLocaleString('en-IN')}`;
}

@Injectable()
export class WhatsappService {
  constructor(private readonly prisma: PrismaService) {}

  private context(restaurantId: string): string {
    return `${restaurantId}:${PROVIDER}`;
  }

  private async getConnection(restaurantId: string) {
    return this.prisma.integrationConnection.findUnique({
      where: { restaurantId_provider: { restaurantId, provider: PROVIDER } },
      include: {
        logs: { orderBy: { createdAt: 'desc' }, take: 20 },
      },
    });
  }

  async getConfig(restaurantId: string) {
    const conn = await this.getConnection(restaurantId);
    const cfg = (conn?.config ?? {}) as StoredConfig;
    const ownerPhone = cfg.ownerPhone ?? process.env.WHATSAPP_OWNER_PHONE ?? '';
    const phoneNumberId =
      conn?.externalAccountId ?? process.env.WHATSAPP_PHONE_NUMBER_ID ?? '';
    const hasAccessToken = Boolean(
      conn?.credentialsEnc || process.env.WHATSAPP_ACCESS_TOKEN,
    );

    return {
      enabled: conn?.enabled ?? false,
      status: conn?.status ?? IntegrationStatus.PENDING_CONFIGURATION,
      phoneNumberId,
      ownerPhone,
      hasAccessToken,
      lastSuccessAt: conn?.lastSuccessAt ?? null,
      lastError: conn?.lastError ?? null,
      logs: conn?.logs ?? [],
    };
  }

  async saveConfig(
    restaurantId: string,
    userId: string,
    dto: WhatsappConfigDto,
  ) {
    const existing = await this.getConnection(restaurantId);
    const phoneNumberId = dto.phoneNumberId?.trim() || null;
    const ownerPhone = sanitizePhone(dto.ownerPhone);

    let credentialsEnc = existing?.credentialsEnc ?? null;
    if (dto.accessToken && dto.accessToken.trim().length > 0) {
      credentialsEnc = encryptSecret(
        dto.accessToken.trim(),
        this.context(restaurantId),
      );
    }

    const ready = Boolean(phoneNumberId && credentialsEnc && ownerPhone);
    const status = ready
      ? IntegrationStatus.CONNECTED
      : IntegrationStatus.PENDING_CONFIGURATION;

    await this.prisma.integrationConnection.upsert({
      where: { restaurantId_provider: { restaurantId, provider: PROVIDER } },
      create: {
        restaurantId,
        provider: PROVIDER,
        enabled: Boolean(dto.enabled),
        status,
        externalAccountId: phoneNumberId,
        credentialsEnc,
        config: { ownerPhone },
        createdById: userId,
      },
      update: {
        enabled: Boolean(dto.enabled),
        status,
        externalAccountId: phoneNumberId,
        credentialsEnc,
        config: { ownerPhone },
      },
    });

    return this.getConfig(restaurantId);
  }

  async getTodaySummary(restaurantId: string) {
    const restaurant = await this.prisma.restaurant.findUnique({
      where: { id: restaurantId },
      select: { name: true },
    });
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const orders = await this.prisma.order.findMany({
      where: {
        branch: { restaurantId },
        createdAt: { gte: startOfDay },
        status: { not: 'CANCELLED' },
      },
      select: {
        totalAmount: true,
        items: {
          select: { nameSnapshot: true, quantity: true },
        },
      },
    });

    let totalSales = 0;
    const dishCounts = new Map<string, number>();
    for (const o of orders) {
      totalSales += Number(o.totalAmount ?? 0);
      for (const item of o.items) {
        dishCounts.set(
          item.nameSnapshot,
          (dishCounts.get(item.nameSnapshot) ?? 0) + item.quantity,
        );
      }
    }

    let topDish = '—';
    let topCount = 0;
    for (const [name, count] of dishCounts.entries()) {
      if (count > topCount) {
        topCount = count;
        topDish = name;
      }
    }

    const name = restaurant?.name ?? 'RestroBro';
    const message = [
      `Today at ${name}`,
      `${orders.length} orders, ${formatINR(totalSales)} in sales`,
      `Top dish: ${topDish}`,
    ].join('\n');

    return {
      restaurantName: name,
      ordersCount: orders.length,
      totalSales,
      topDish,
      message,
    };
  }

  async dispatch(
    restaurantId: string,
    opts: {
      recipientType: 'owner' | 'guest';
      toPhone?: string;
      event: string;
      bodyText: string;
      consentVerified?: boolean;
    },
  ) {
    if (opts.recipientType === 'guest' && !opts.consentVerified) {
      throw new BadRequestException(
        'Guest did not opt in to WhatsApp messages.',
      );
    }

    const existing = await this.getConnection(restaurantId);
    const conn =
      existing ??
      (await this.prisma.integrationConnection.create({
        data: {
          restaurantId,
          provider: PROVIDER,
          enabled: false,
          status: IntegrationStatus.PENDING_CONFIGURATION,
          config: {},
        },
      }));

    const cfg = (conn.config ?? {}) as StoredConfig;
    const phoneNumberId =
      conn.externalAccountId ?? process.env.WHATSAPP_PHONE_NUMBER_ID ?? '';
    const toPhone = sanitizePhone(
      opts.toPhone ?? cfg.ownerPhone ?? process.env.WHATSAPP_OWNER_PHONE ?? '',
    );

    let accessToken = process.env.WHATSAPP_ACCESS_TOKEN ?? '';
    if (conn.credentialsEnc) {
      try {
        accessToken = decryptSecret(
          conn.credentialsEnc,
          this.context(restaurantId),
        );
      } catch {
        accessToken = '';
      }
    }

    const hasLiveCreds = Boolean(
      conn.enabled && phoneNumberId && accessToken && toPhone,
    );

    let mode: 'live_meta_api' | 'demo' = 'demo';
    let level: 'INFO' | 'ERROR' = 'INFO';
    let ok = true;
    let detail =
      'Simulated (add Meta WhatsApp Cloud API credentials and enable to send live).';

    if (hasLiveCreds) {
      mode = 'live_meta_api';
      try {
        const endpoint = `https://graph.facebook.com/v21.0/${encodeURIComponent(phoneNumberId)}/messages`;
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            messaging_product: 'whatsapp',
            to: toPhone,
            type: 'text',
            text: { preview_url: true, body: opts.bodyText },
          }),
          signal: AbortSignal.timeout(8000),
        });
        const data = (await res.json().catch(() => ({}))) as {
          error?: { message?: string };
        };
        if (res.ok) {
          detail = `Sent live to +${toPhone}: ${opts.bodyText}`;
          await this.prisma.integrationConnection.update({
            where: { id: conn.id },
            data: { lastSuccessAt: new Date(), lastError: null },
          });
        } else {
          ok = false;
          level = 'ERROR';
          detail = `Meta API error (${res.status}): ${data?.error?.message ?? 'request failed'}`;
          await this.prisma.integrationConnection.update({
            where: { id: conn.id },
            data: { lastError: detail },
          });
        }
      } catch (err) {
        ok = false;
        level = 'ERROR';
        detail = `Network error: ${err instanceof Error ? err.message : String(err)}`;
        await this.prisma.integrationConnection.update({
          where: { id: conn.id },
          data: { lastError: detail },
        });
      }
    }

    const log = await this.prisma.integrationLog.create({
      data: {
        connectionId: conn.id,
        level,
        event: opts.event,
        message: hasLiveCreds ? detail : `[SIMULATED] ${opts.bodyText}`,
      },
    });

    return { ok, mode, detail, preview: opts.bodyText, log };
  }
}

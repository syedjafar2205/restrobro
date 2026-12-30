"use client";

import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { SettingsTabs } from "@/components/settings/settings-tabs";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { api } from "@/lib/api";
import { toast } from "@/lib/toast";

interface WhatsappLog {
  id: string;
  level: string;
  event: string;
  message: string;
  createdAt: string;
}

interface WhatsappConfigResponse {
  enabled: boolean;
  status: string;
  phoneNumberId: string;
  ownerPhone: string;
  hasAccessToken: boolean;
  lastSuccessAt: string | null;
  lastError: string | null;
  logs: WhatsappLog[];
}

interface SummaryPreview {
  restaurantName: string;
  ordersCount: number;
  totalSales: number;
  topDish: string;
  message: string;
}

export default function WhatsappSettingsPage() {
  const qc = useQueryClient();
  const [enabled, setEnabled] = useState(false);
  const [phoneNumberId, setPhoneNumberId] = useState("");
  const [ownerPhone, setOwnerPhone] = useState("");
  const [accessToken, setAccessToken] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["whatsapp-config"],
    queryFn: () => api.get<WhatsappConfigResponse>("/api/v1/whatsapp/config"),
  });

  const { data: preview } = useQuery({
    queryKey: ["whatsapp-summary-preview"],
    queryFn: () => api.get<SummaryPreview>("/api/v1/whatsapp/daily-summary/preview"),
  });

  useEffect(() => {
    if (!data) return;
    setEnabled(data.enabled);
    setPhoneNumberId(data.phoneNumberId);
    setOwnerPhone(data.ownerPhone);
  }, [data]);

  const saveMutation = useMutation({
    mutationFn: () =>
      api.put<WhatsappConfigResponse>("/api/v1/whatsapp/config", {
        enabled,
        phoneNumberId,
        ownerPhone,
        ...(accessToken.trim() ? { accessToken: accessToken.trim() } : {}),
      }),
    onSuccess: () => {
      setAccessToken("");
      qc.invalidateQueries({ queryKey: ["whatsapp-config"] });
      toast.success("WhatsApp settings saved.");
    },
    onError: (err: Error) => toast.error(err.message || "Could not save settings."),
  });

  const testMutation = useMutation({
    mutationFn: () =>
      api.post<{ ok: boolean; mode: string; detail: string }>("/api/v1/whatsapp/test", {}),
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ["whatsapp-config"] });
      toast.success(
        res.mode === "live_meta_api"
          ? "Test WhatsApp message sent live."
          : "Demo mode: test message logged below.",
      );
    },
    onError: (err: Error) => toast.error(err.message || "Test send failed."),
  });

  const summaryMutation = useMutation({
    mutationFn: () =>
      api.post<{ ok: boolean; mode: string; detail: string }>(
        "/api/v1/whatsapp/daily-summary",
        {},
      ),
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ["whatsapp-config"] });
      toast.success(
        res.mode === "live_meta_api"
          ? "Daily summary sent to owner WhatsApp."
          : "Demo mode: daily summary logged below.",
      );
    },
    onError: (err: Error) => toast.error(err.message || "Daily summary failed."),
  });

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-[32px] font-semibold tracking-tight text-foreground">
          WhatsApp & Day Summary
        </h1>
        <p className="text-sm text-muted-foreground">
          Send closing sales summaries straight to the owner&rsquo;s WhatsApp via the official Meta Cloud API.
        </p>
      </div>

      <SettingsTabs />

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="p-6 lg:col-span-7">
          <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
            <div>
              <h2 className="font-display text-xl font-semibold text-foreground">
                Meta WhatsApp Business Cloud API
              </h2>
              <p className="text-xs text-muted-foreground">
                {data?.hasAccessToken
                  ? "Access token saved encrypted (AES-256-GCM)."
                  : "Leave blank to run safely in demo simulator mode."}
              </p>
            </div>
            <Switch
              checked={enabled}
              onCheckedChange={setEnabled}
              aria-label="Enable live WhatsApp sending"
            />
          </div>

          <div className="mt-5 space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="wa-owner-phone">Owner WhatsApp number</Label>
              <Input
                id="wa-owner-phone"
                value={ownerPhone}
                onChange={(e) => setOwnerPhone(e.target.value)}
                placeholder="919876543210"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="wa-phone-id">Meta Phone Number ID</Label>
              <Input
                id="wa-phone-id"
                value={phoneNumberId}
                onChange={(e) => setPhoneNumberId(e.target.value)}
                placeholder="123456789012345"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="wa-token">
                Access Token {data?.hasAccessToken ? "(enter to replace)" : ""}
              </Label>
              <Input
                id="wa-token"
                type="password"
                value={accessToken}
                onChange={(e) => setAccessToken(e.target.value)}
                placeholder={data?.hasAccessToken ? "••••••••••••••••" : "EAAG..."}
              />
            </div>

            {data?.lastError && (
              <p className="text-xs text-destructive">{data.lastError}</p>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                onClick={() => saveMutation.mutate()}
                disabled={saveMutation.isPending || isLoading}
              >
                Save settings
              </Button>
              <Button
                variant="outline"
                onClick={() => testMutation.mutate()}
                disabled={testMutation.isPending}
              >
                Send test message
              </Button>
            </div>
          </div>
        </Card>

        <Card className="flex flex-col justify-between p-6 lg:col-span-5">
          <div>
            <h2 className="font-display text-xl font-semibold text-foreground">
              Today&rsquo;s summary preview
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Generated live from today&rsquo;s non-cancelled orders.
            </p>
            <pre className="mt-4 whitespace-pre-wrap rounded-[var(--radius-card)] border border-border bg-background p-4 font-sans text-sm leading-relaxed text-foreground">
              {preview?.message ?? "Loading today's summary…"}
            </pre>
          </div>
          <Button
            className="mt-5 w-full"
            onClick={() => summaryMutation.mutate()}
            disabled={summaryMutation.isPending}
          >
            Send today&rsquo;s summary now
          </Button>
        </Card>
      </div>

      <Card className="p-6">
        <h2 className="font-display text-xl font-semibold text-foreground">
          Recent activity
        </h2>
        {data?.logs && data.logs.length > 0 ? (
          <ul className="mt-4 divide-y divide-border border-t border-border">
            {data.logs.map((log) => (
              <li key={log.id} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between">
                <div className="min-w-0">
                  <span className="text-xs font-medium text-primary">{log.event}</span>
                  <p className="text-sm text-foreground">{log.message}</p>
                </div>
                <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
                  {new Date(log.createdAt).toLocaleString()}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-muted-foreground">
            No WhatsApp messages logged yet. Click &ldquo;Send test message&rdquo; to preview it.
          </p>
        )}
      </Card>
    </div>
  );
}

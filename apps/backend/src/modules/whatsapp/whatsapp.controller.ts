import { Body, Controller, Get, Post, Put } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { SessionUser } from '@restrobro/types';
import { Auth } from '../../common/decorators/auth.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { WhatsappService, type WhatsappConfigDto } from './whatsapp.service';

@ApiTags('whatsapp')
@Controller('v1/whatsapp')
export class WhatsappController {
  constructor(private readonly whatsapp: WhatsappService) {}

  @Get('config')
  @Auth('settings.manage')
  getConfig(@CurrentUser() user: SessionUser) {
    return this.whatsapp.getConfig(user.restaurantId);
  }

  @Put('config')
  @Auth('settings.manage')
  saveConfig(
    @CurrentUser() user: SessionUser,
    @Body() body: WhatsappConfigDto,
  ) {
    return this.whatsapp.saveConfig(user.restaurantId, user.id, body);
  }

  @Get('daily-summary/preview')
  @Auth('settings.manage')
  previewSummary(@CurrentUser() user: SessionUser) {
    return this.whatsapp.getTodaySummary(user.restaurantId);
  }

  @Post('test')
  @Auth('settings.manage')
  sendTest(@CurrentUser() user: SessionUser) {
    return this.whatsapp.dispatch(user.restaurantId, {
      recipientType: 'owner',
      event: 'whatsapp.test',
      bodyText:
        'RestroBro WhatsApp connection test succeeded. Your daily summaries will arrive here.',
    });
  }

  @Post('daily-summary')
  @Auth('settings.manage')
  async sendDailySummary(@CurrentUser() user: SessionUser) {
    const summary = await this.whatsapp.getTodaySummary(user.restaurantId);
    const result = await this.whatsapp.dispatch(user.restaurantId, {
      recipientType: 'owner',
      event: 'whatsapp.daily_summary',
      bodyText: summary.message,
    });
    return { ...result, summary };
  }
}

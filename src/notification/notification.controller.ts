import { Controller, Get } from '@nestjs/common';

@Controller('notification')
export class NotificationController {
  @Get()
  getAllNotifications() {
    return {
      success: true,
      message: 'Notifications fetched successfully',
    };
  }
}
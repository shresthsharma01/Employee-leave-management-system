import { CloudinaryService } from '../cloudinary/cloudinary.service';
import {
  Controller,
  Get,
  Put,
  Body,
  Request,
  UseGuards,
  UploadedFile,
  UseInterceptors,
  Query,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard/jwt-auth.guard';
import { EmployeeService } from './employee.service';

@Controller('employee')
export class EmployeeController {
  constructor(
    private readonly employeeService: EmployeeService,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Request() req: any) {
    return req.user;
  }

  @UseGuards(JwtAuthGuard)
  @Put('profile')
  updateProfile(
    @Request() req: any,
    @Body() body: any,
  ) {
    return {
      user: req.user,
      updateData: body,
    };
  }

  @UseGuards(JwtAuthGuard)
  @Get('notifications')
  getNotifications(
    @Request() req: any,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    return this.employeeService.getNotifications(
      req.user.id,
      +page,
      +limit,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Put('profile-picture')
  @UseInterceptors(FileInterceptor('file'))
  async uploadProfilePicture(
    @UploadedFile() file: any,
  ) {
    return await this.cloudinaryService.uploadImage(
      file,
    );
  }
}
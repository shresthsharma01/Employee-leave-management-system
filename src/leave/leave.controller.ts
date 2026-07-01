import {
  Controller,
  Get,
  Post,
  Put,
  Param,
  Body,
  Request,
  UseGuards,
  Query,
} from '@nestjs/common';
import { LeaveService } from './leave.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard/jwt-auth.guard';
import { RolesGuard } from '../auth/roles/roles.guard';
import { Roles } from '../auth/roles/roles.decorator';
import { LeaveStatus } from './entities/leave.entity';

@Controller('leave')
@UseGuards(JwtAuthGuard)
export class LeaveController {
  constructor(private readonly leaveService: LeaveService) {}

  @Post()
  applyLeave(
    @Body() body: any,
    @Request() req: any,
  ) {
    return this.leaveService.applyLeave({
      ...body,
      employeeId: req.user.id,
    });
  }

  @Get()
  getMyLeaves(
    @Request() req: any,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('status') status?: LeaveStatus,
  ) {
    return this.leaveService.getMyLeaves(
      req.user.id,
      +page,
      +limit,
      status,
    );
  }

  @Get(':id')
  getLeaveById(@Param('id') id: string) {
    return this.leaveService.getLeaveById(id);
  }

  @Put(':id/cancel')
  cancelLeave(
    @Param('id') id: string,
    @Body() body: any,
    @Request() req: any,
  ) {
    return this.leaveService.cancelLeave(
      id,
      req.user.role,
      body.comment,
    );
  }

  @Put(':id/approve')
  @Roles('ADMIN', 'HR')
  @UseGuards(JwtAuthGuard, RolesGuard)
  approveLeave(
    @Param('id') id: string,
    @Body() body: any,
    @Request() req: any,
  ) {
    return this.leaveService.approveLeave(
      id,
      req.user.role,
      body.comment,
    );
  }

  @Put(':id/reject')
  @Roles('ADMIN', 'HR')
  @UseGuards(JwtAuthGuard, RolesGuard)
  rejectLeave(
    @Param('id') id: string,
    @Body() body: any,
    @Request() req: any,
  ) {
    return this.leaveService.rejectLeave(
      id,
      req.user.role,
      body.comment,
    );
  }
}
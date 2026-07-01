import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Request,
  UseGuards,
  Query,
} from '@nestjs/common';
import { AdminService } from './admin.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard/jwt-auth.guard';

@Controller('admin')
@UseGuards(JwtAuthGuard)
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('dashboard')
  getDashboardStats(
    @Request() req: any,
  ) {
    if (
      req.user.role !== 'ADMIN' &&
      req.user.role !== 'HR'
    ) {
      return {
        message: 'Access denied',
      };
    }

    return this.adminService.getDashboardStats();
  }

  @Get('leaves')
  getAllLeaveRequests(
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    return this.adminService.getAllLeaveRequests(
      +page,
      +limit,
    );
  }

  @Get('employees')
  getAllEmployees(
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('search') search?: string,
  ) {
    return this.adminService.getAllEmployees(
      +page,
      +limit,
      search,
    );
  }

  @Get('employees/:id')
  getEmployeeById(@Param('id') id: string) {
    return this.adminService.getEmployeeById(id);
  }

  @Post('employees')
  createEmployee(
    @Body() body: any,
    @Request() req: any,
  ) {
    if (
      body.role === 'HR' &&
      req.user.role !== 'ADMIN'
    ) {
      return {
        message: 'Only ADMIN can create HR',
      };
    }

    return this.adminService.createEmployee(body);
  }

  @Put('employees/:id')
  updateEmployee(
    @Param('id') id: string,
    @Body() body: any,
    @Request() req: any,
  ) {
    if (
      body.role === 'HR' &&
      req.user.role !== 'ADMIN'
    ) {
      return {
        message: 'Only ADMIN can update HR',
      };
    }

    return this.adminService.updateEmployee(id, body);
  }

  @Delete('employees/:id')
  deleteEmployee(
    @Param('id') id: string,
  ) {
    return this.adminService.deleteEmployee(id);
  }
}
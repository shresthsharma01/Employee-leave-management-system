import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';

import { Employee } from '../employee/entities/employee.entity';
import { Leave } from '../leave/entities/leave.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Employee, Leave]),
  ],
  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Employee } from './entities/employee.entity';
import { Leave } from '../leave/entities/leave.entity';

import { EmployeeController } from './employee.controller';
import { EmployeeService } from './employee.service';

import { CloudinaryModule } from '../cloudinary/cloudinary.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Employee,
      Leave,
    ]),
    CloudinaryModule,
  ],
  controllers: [EmployeeController],
  providers: [EmployeeService],
  exports: [TypeOrmModule],
})
export class EmployeeModule {}
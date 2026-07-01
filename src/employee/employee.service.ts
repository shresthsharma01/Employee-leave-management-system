import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Employee } from './entities/employee.entity';
import { Leave } from '../leave/entities/leave.entity';

@Injectable()
export class EmployeeService {
  constructor(
    @InjectRepository(Employee)
    private employeeRepository: Repository<Employee>,

    @InjectRepository(Leave)
    private leaveRepository: Repository<Leave>,
  ) {}

  async getNotifications(
    employeeId: number,
    page: number = 1,
    limit: number = 10,
  ) {
    const [leaves, total] =
      await this.leaveRepository.findAndCount({
        skip: (page - 1) * limit,
        take: limit,
        order: {
          createdAt: 'DESC',
        },
      });

    return {
      employeeId,
      notifications: leaves
        .filter((leave) => leave.notification)
        .map((leave) => leave.notification),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async uploadProfilePicture(
    employeeId: number,
    imageUrl: string,
  ) {
    const employee =
      await this.employeeRepository.findOne({
        where: { id: employeeId },
      });

    if (!employee) {
      return {
        message: 'Employee not found',
      };
    }

    employee.profilePicture = imageUrl;

    await this.employeeRepository.save(
      employee,
    );

    return {
      message: 'Profile picture uploaded',
      imageUrl,
    };
  }
}
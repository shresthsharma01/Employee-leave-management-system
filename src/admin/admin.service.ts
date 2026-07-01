import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';

import { Employee } from '../employee/entities/employee.entity';
import { Leave, LeaveStatus } from '../leave/entities/leave.entity';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(Employee)
    private employeeRepository: Repository<Employee>,

    @InjectRepository(Leave)
    private leaveRepository: Repository<Leave>,
  ) {}

  async getAllLeaveRequests(
    page: number = 1,
    limit: number = 10,
  ) {
    const [data, total] =
      await this.leaveRepository.findAndCount({
        skip: (page - 1) * limit,
        take: limit,
        order: {
          createdAt: 'DESC',
        },
      });

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getAllEmployees(
    page: number = 1,
    limit: number = 10,
    search?: string,
  ) {
    const whereCondition = search
      ? {
          name: Like(`${search}%`),
        }
      : {};

    const [data, total] =
      await this.employeeRepository.findAndCount({
        where: whereCondition,
        skip: (page - 1) * limit,
        take: limit,
      });

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getEmployeeById(id: string) {
    return await this.employeeRepository.findOne({
      where: { id: Number(id) },
    });
  }

  async createEmployee(body: any) {
    const employee = this.employeeRepository.create(body);
    return await this.employeeRepository.save(employee);
  }

  async updateEmployee(id: string, body: any) {
    await this.employeeRepository.update(Number(id), body);

    return await this.employeeRepository.findOne({
      where: { id: Number(id) },
    });
  }

  async deleteEmployee(id: string) {
    const employee = await this.employeeRepository.findOne({
      where: { id: Number(id) },
    });

    if (!employee) {
      return {
        message: 'Employee not found',
      };
    }

    if (employee.role === 'HR') {
      return {
        message: 'Only ADMIN can delete HR',
      };
    }

    await this.employeeRepository.delete(Number(id));

    return {
      message: `Employee ${id} deleted`,
    };
  }

  async getDashboardStats() {
    const totalEmployees =
      await this.employeeRepository.count();

    const totalHR = await this.employeeRepository.count({
      where: { role: 'HR' as any },
    });

    const pendingLeaves =
      await this.leaveRepository.count({
        where: { status: LeaveStatus.PENDING },
      });

    const approvedLeaves =
      await this.leaveRepository.count({
        where: { status: LeaveStatus.APPROVED },
      });

    const rejectedLeaves =
      await this.leaveRepository.count({
        where: { status: LeaveStatus.REJECTED },
      });

    const cancelledLeaves =
      await this.leaveRepository.count({
        where: { status: LeaveStatus.CANCELLED },
      });

    return {
      totalEmployees,
      totalHR,
      pendingLeaves,
      approvedLeaves,
      rejectedLeaves,
      cancelledLeaves,
    };
  }
}
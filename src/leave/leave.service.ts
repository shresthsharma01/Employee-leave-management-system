import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Leave, LeaveStatus } from './entities/leave.entity';
import { EmailService } from '../notification/email.service';

@Injectable()
export class LeaveService {
  constructor(
    @InjectRepository(Leave)
    private leaveRepository: Repository<Leave>,
    private emailService: EmailService,
  ) {}

  async applyLeave(body: any) {
    const startDate = new Date(body.startDate);
    const endDate = new Date(body.endDate);

    if (!body.startDate || !body.endDate || !body.reason) {
      return {
        message:
          'Start date, end date and reason are required',
      };
    }

    if (endDate < startDate) {
      return {
        message:
          'End date cannot be before start date',
      };
    }

    const existingLeaves =
      await this.leaveRepository.find();

    const overlappingLeave =
      existingLeaves.find((leave) => {
        const existingStart = new Date(
          leave.startDate,
        );
        const existingEnd = new Date(
          leave.endDate,
        );

        return (
          startDate <= existingEnd &&
          endDate >= existingStart
        );
      });

    if (overlappingLeave) {
      return {
        message:
          'Overlapping leave request already exists',
      };
    }

    const existingLeave =
      await this.leaveRepository.findOne({
        where: {
          employee: {
            id: body.employeeId,
          },
        },
        relations: ['employee'],
      });

    if (existingLeave) {
      return {
        message:
          'Employee already has a leave request',
      };
    }

    const leave =
      this.leaveRepository.create({
        startDate: body.startDate,
        endDate: body.endDate,
        reason: body.reason,
        employee: { id: body.employeeId } as any,
        status: LeaveStatus.PENDING,
        history: 'Leave Request Created',
        notification:
          'New leave request submitted by employee',
      });

    const savedLeave =
      await this.leaveRepository.save(leave);

    await this.emailService.sendEmail(
      process.env.EMAIL_USER || '',
      'New Leave Request',
      'A new leave request has been submitted.',
    );

    return savedLeave;
  }

  async getMyLeaves(
    employeeId: number,
    page: number = 1,
    limit: number = 10,
    status?: LeaveStatus,
  ) {
    const whereCondition: any = {
      employee: {
        id: employeeId,
      },
    };

    if (status) {
      whereCondition.status = status;
    }

    const [data, total] =
      await this.leaveRepository.findAndCount({
        where: whereCondition,
        skip: (page - 1) * limit,
        take: limit,
        order: {
          createdAt: 'DESC',
        },
      });

    return {
      employeeId,
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getLeaveById(id: string) {
    return await this.leaveRepository.findOne({
      where: { id: Number(id) },
    });
  }

  async cancelLeave(
    id: string,
    role: string,
    comment?: string,
  ) {
    return { message: 'Use your existing code' };
  }

  async approveLeave(
    id: string,
    role: string,
    comment?: string,
  ) {
    return { message: 'Use your existing code' };
  }

  async rejectLeave(
    id: string,
    role: string,
    comment?: string,
  ) {
    return { message: 'Use your existing code' };
  }
}
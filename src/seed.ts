import 'reflect-metadata';
import * as dotenv from 'dotenv';
import { faker } from '@faker-js/faker';

dotenv.config();

import { DataSource } from 'typeorm';
import { Employee, Role } from './employee/entities/employee.entity';
import {
  Leave,
  LeaveStatus,
} from './leave/entities/leave.entity';

const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DATABASE_HOST,
  port: Number(process.env.DATABASE_PORT),
  username: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  ssl: {
    rejectUnauthorized: false,
  },
  entities: [Employee, Leave],
});

async function seed() {
  await AppDataSource.initialize();

  const employeeRepository =
    AppDataSource.getRepository(Employee);

  const leaveRepository =
    AppDataSource.getRepository(Leave);

  const statuses = [
    LeaveStatus.PENDING,
    LeaveStatus.APPROVED,
    LeaveStatus.REJECTED,
    LeaveStatus.CANCELLED,
  ];

  const employees: Employee[] = [];

  console.log('Creating Employees...');

  for (let i = 20001; i <= 30000; i++) {
    const employee =
      employeeRepository.create({
        name: faker.person.fullName(),
        email: `employee${i}@gmail.com`,
        password: '123456',
        role: Role.EMPLOYEE,
      });

    const savedEmployee =
      await employeeRepository.save(employee);

    employees.push(savedEmployee);
  }

  console.log('Creating Leaves...');

  for (let leaveNo = 20001; leaveNo <= 30000; leaveNo++) {
    const employee =
      employees[(leaveNo - 1) % employees.length];

    const startDate = faker.date.future();
    const endDate = new Date(startDate);

    endDate.setDate(
      endDate.getDate() +
        faker.number.int({
          min: 1,
          max: 5,
        }),
    );

    const leave =
      leaveRepository.create({
        startDate,
        endDate,
        reason: faker.lorem.sentence(),
        status:
          statuses[
            faker.number.int({
              min: 0,
              max: 3,
            })
          ],
        history: 'Seed Data',
        notification: `Leave request submitted by ${employee.name}`,
        employee,
      });

    await leaveRepository.save(leave);
  }

  console.log(
    '✅ 10000 Employees and 10000 Leaves Seeded',
  );

  await AppDataSource.destroy();
}
seed().catch(console.error);

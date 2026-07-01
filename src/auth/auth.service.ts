import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';

import { Employee } from '../employee/entities/employee.entity';
import { RegisterDto } from './dto/register.dto/register.dto';
import { LoginDto } from './dto/login.dto/login.dto';

@Injectable()
export class AuthService {
constructor(
@InjectRepository(Employee)
private employeeRepository: Repository<Employee>,
private jwtService: JwtService,
) {}

async register(registerDto: RegisterDto) {
const employee = this.employeeRepository.create(registerDto);
return await this.employeeRepository.save(employee);
}

async login(loginDto: LoginDto) {
const employee = await this.employeeRepository.findOne({
where: { email: loginDto.email },
});


if (!employee) {
  return { message: 'Employee not found' };
}

if (employee.password !== loginDto.password) {
  return { message: 'Invalid password' };
}

const token = this.jwtService.sign({
  id: employee.id,
  email: employee.email,
  role: employee.role,
});

return {
  access_token: token,
};

}
}

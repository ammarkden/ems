import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import {
  EmployeeWithDepartment,
  EmployeesListResponse,
  FindEmployeesDto,
  CreateEmployeeDto,
  UpdateEmployeeDto,
} from './employees.types';

@Injectable()
export class EmployeesService {
  constructor(private prisma: PrismaService) {}

  async findAll(query: FindEmployeesDto): Promise<EmployeesListResponse> {
    const page = Number(query.page) || 1;
    const limit = Number(query.limit) || 10;
    const search = query?.search?.trim();

    const where = search
      ? {
          OR: [
            { firstName: { contains: search } },
            { email: { contains: search } },
          ],
        }
      : undefined;

    const [data, total] = await this.prisma.$transaction([
      this.prisma.employee.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        include: { department: true },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.employee.count({ where }),
    ]);

    return { data, total };
  }

  async findOne(id: string): Promise<EmployeeWithDepartment> {
    const employee = await this.prisma.employee.findUnique({
      where: { id },
      include: { department: true },
    });

    if (!employee) {
      throw new NotFoundException('Employee not found');
    }

    return employee;
  }

  async findOneByUserId(userId: string): Promise<EmployeeWithDepartment> {
    const employee = await this.prisma.employee.findFirst({
      where: { user: { id: userId } },
      include: { department: true },
    });

    if (!employee) {
      throw new NotFoundException('Employee not found for this user');
    }

    return employee;
  }

async create(data: CreateEmployeeDto) {
  try {
    return await this.prisma.employee.create({
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        hireDate: data.hireDate,
        salary: data.salary ? Number(data.salary) : null,
        department: data.departmentId
          ? { connect: { id: data.departmentId } }
          : undefined,
      },
      include: { department: true },
    });
  } catch (error: any) {
    if (error?.code === 'P2002') {
      throw new BadRequestException('Email already exists');
    }
    throw error;
  }
}
async update(
  id: string,
  data: UpdateEmployeeDto
): Promise<EmployeeWithDepartment> {
  try {
    const { departmentId, salary, ...rest } = data;

    return await this.prisma.employee.update({
      where: { id },
      data: {
        ...rest,
        salary: salary !== undefined ? Number(salary) : undefined,
        department:
          departmentId !== undefined
            ? departmentId
              ? { connect: { id: departmentId } }
              : { disconnect: true }
            : undefined,
      },
      include: { department: true },
    });
  } catch (error: any) {
    if (error.code === 'P2025') {
      throw new NotFoundException('Employee not found');
    }
    throw new BadRequestException('Failed to update employee');
  }
}

  async remove(id: string): Promise<{ id: string }> {
    try {
      return await this.prisma.employee.delete({
        where: { id },
        select: { id: true },
      });
    } catch (error: any) {
      if (error.code === 'P2025') {
        throw new NotFoundException('Employee not found');
      }
      throw new BadRequestException('Failed to delete employee');
    }
  }
}
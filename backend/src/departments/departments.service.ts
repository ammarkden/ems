import {
  Injectable,
  BadRequestException,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import {
  DepartmentWithEmployees,
  FindDepartmentsQuery,
  CreateDepartmentDto,
  UpdateDepartmentDto,
} from './departments.types';

@Injectable()
export class DepartmentsService {
  constructor(private prisma: PrismaService) {}

  async findAll(query: FindDepartmentsQuery): Promise<DepartmentWithEmployees[]> {
    try {
      const search = query?.search?.trim();

      const where = search
        ? {
            name: {
              contains: search,
            },
          }
        : undefined;

      const departments = await this.prisma.department.findMany({
        where,
        include: { employees: true },
        orderBy: { id: 'desc' },
      });
      return departments;
    } catch {
      throw new InternalServerErrorException('Failed to fetch departments');
    }
  }

  async findOne(id: string): Promise<DepartmentWithEmployees | null> {
    try {
      const department = await this.prisma.department.findUnique({
        where: { id },
        include: { employees: true },
      });
      return department;
    } catch {
      throw new BadRequestException('Failed to fetch department');
    }
  }

  async findOneByUserId(userId: string): Promise<DepartmentWithEmployees | null> {
    try {
      const department = await this.prisma.department.findFirst({
        where: {
          employees: {
            some: {
              user: {
                id: userId,
              },
            },
          },
        },
        include: { employees: true },
      });
      return department;
    } catch {
      throw new BadRequestException('Failed to fetch user department');
    }
  }

  async create(body: CreateDepartmentDto): Promise<DepartmentWithEmployees | null> {
    try {
      const createdDepartment = await this.prisma.$transaction(async (tx) => {
        const department = await tx.department.create({
          data: { name: body.name },
        });

        if (body.employeeIds?.length) {
          await tx.employee.updateMany({
            where: { id: { in: body.employeeIds } },
            data: { departmentId: department.id },
          });
        }

        const departmentWithEmployees = await tx.department.findUnique({
          where: { id: department.id },
          include: { employees: true },
        });

        return departmentWithEmployees;
      });

      return createdDepartment;
    } catch (error: any) {
      if (error?.code === 'P2002') {
        throw new BadRequestException('Department name already exists');
      }
      throw new InternalServerErrorException('Failed to create department');
    }
  }

  async update(
    id: string,
    body: UpdateDepartmentDto
  ): Promise<DepartmentWithEmployees | null> {
    try {
      const { employeeIds, name } = body;

      const updatedDepartment = await this.prisma.$transaction(async (tx) => {
        if (name) {
          await tx.department.update({
            where: { id },
            data: { name },
          });
        }

        if (employeeIds) {
          await tx.employee.updateMany({
            where: { departmentId: id },
            data: { departmentId: null },
          });

          await tx.employee.updateMany({
            where: { id: { in: employeeIds } },
            data: { departmentId: id },
          });
        }

        const departmentWithEmployees = await tx.department.findUnique({
          where: { id },
          include: { employees: true },
        });

        return departmentWithEmployees;
      });

      return updatedDepartment;
    } catch (error: any) {
      if (error?.code === 'P2025') {
        throw new NotFoundException('Department not found');
      }
      if (error?.code === 'P2002') {
        throw new BadRequestException('Department name already exists');
      }
      throw new BadRequestException('Failed to update department');
    }
  }

  async remove(id: string): Promise<{ id: string; name: string }> {
    try {
      const deletedDepartment = await this.prisma.department.delete({
        where: { id },
        select: { id: true, name: true },
      });
      return deletedDepartment;
    } catch (error: any) {
      if (error?.code === 'P2025') {
        throw new NotFoundException('Department not found');
      }
      throw new BadRequestException('Failed to delete department');
    }
  }
}

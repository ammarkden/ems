import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import {
  UsersListResponse,
  UserWithEmployee,
} from './users.types';
import { FindUsersDto, CreateUserDto, UpdateUserDto } from './users.dto';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findAll(query: FindUsersDto): Promise<UsersListResponse> {
    try {
      const page = Number(query.page) || 1;
      const limit = Number(query.limit) || 10;
      const search = query?.search?.trim();

      const where = search
        ? {
            OR: [
              { firstName: { contains: search } },
              { lastName: { contains: search } },
              { email: { contains: search } },
            ],
          }
        : {};

      const [data, total] = await this.prisma.$transaction([
        this.prisma.user.findMany({
          where,
          skip: (page - 1) * limit,
          take: limit,
          orderBy: { createdAt: 'desc' },
          include: {
            employee: {
              include: {
                department: true,
              },
            },
          },
        }),
        this.prisma.user.count({ where }),
      ]);

      return { data, total };
    } catch {
      throw new InternalServerErrorException('Failed to fetch users');
    }
  }

  async findOne(id: string): Promise<UserWithEmployee> {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: {
        employee: {
          include: { department: true },
        },
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async create(data: CreateUserDto): Promise<UserWithEmployee> {
    try {
      if (!data.password) {
        throw new BadRequestException('Password is required');
      }

      const hashedPassword = await bcrypt.hash(data.password, 10);

      return await this.prisma.user.create({
        data: {
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          password: hashedPassword,
          role: data.role,
          employee: data.employeeId
            ? { connect: { id: data.employeeId } }
            : undefined,
        },
        include: {
          employee: {
            include: { department: true },
          },
        },
      });
    } catch (error: any) {
      if (error instanceof BadRequestException) {
        throw error;
      }
      if (error?.code === 'P2002') {
        throw new BadRequestException('Email already exists');
      }
      if (error?.code === 'P2025') {
        throw new NotFoundException('Employee not found');
      }
      throw new InternalServerErrorException('Failed to create user');
    }
  }

  async update(id: string, data: UpdateUserDto): Promise<UserWithEmployee> {
    try {
      return await this.prisma.user.update({
        where: { id },
        data,
        include: {
          employee: {
            include: { department: true },
          },
        },
      });
    } catch (error: any) {
      if (error?.code === 'P2025') {
        throw new NotFoundException('User not found');
      }
      if (error?.code === 'P2002') {
        throw new BadRequestException('Email already exists');
      }
      throw new BadRequestException('Failed to update user');
    }
  }

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({ where: { email } });
  }

  async remove(id: string): Promise<{ id: string }> {
    try {
      return await this.prisma.user.delete({
        where: { id },
        select: { id: true },
      });
    } catch (error: any) {
      if (error?.code === 'P2025') {
        throw new NotFoundException('User not found');
      }
      throw new BadRequestException('Failed to delete user');
    }
  }
}

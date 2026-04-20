import {
  Injectable,
  NotFoundException,
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import {
  DashboardResponse,
  MeResponse,
  RecentEmployee,
  StatsResponse,
} from './dashboard.types';

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  async getDashboard(userId: string): Promise<DashboardResponse> {
    try {
      const me = await this.getMe(userId);

      if (!me) {
        throw new NotFoundException('User not found');
      }

      if (me.role !== 'ADMIN') {
        const userDashboard = { me };
        return userDashboard;
      }

      const [stats, recentEmployees] = await Promise.all([
        this.getStats(),
        this.getRecentEmployees(),
      ]);

      const adminDashboard = {
        me,
        stats,
        recentEmployees,
      };
      return adminDashboard;
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new InternalServerErrorException('Failed to fetch dashboard');
    }
  }

  private async getMe(userId: string): Promise<MeResponse | null> {
    try {
      const me = await this.prisma.user.findUnique({
        where: { id: userId },
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
          role: true,
          createdAt: true,
          employee: {
            select: {
              department: {
                select: { name: true },
              },
            },
          },
        },
      });

      if (!me) {
        return null;
      }

      const meResponse = {
        id: me.id,
        firstName: me.firstName,
        lastName: me.lastName,
        email: me.email,
        role: me.role,
        createdAt: me.createdAt,
        department: me.employee?.department ?? null,
      };

      return meResponse;
    } catch {
      throw new BadRequestException('Failed to fetch current user');
    }
  }

  private async getStats(): Promise<StatsResponse> {
    try {
      const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

      const [employees, departments, recentHires] =
        await this.prisma.$transaction([
          this.prisma.employee.count(),
          this.prisma.department.count(),
          this.prisma.employee.count({
            where: { createdAt: { gte: sevenDaysAgo } },
          }),
        ]);

      const stats = {
        employees,
        departments,
        recentHires,
      };

      return stats;
    } catch {
      throw new InternalServerErrorException('Failed to fetch dashboard stats');
    }
  }

  private async getRecentEmployees(): Promise<RecentEmployee[]> {
    try {
      const data = await this.prisma.employee.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
          createdAt: true,
          department: {
            select: { name: true },
          },
        },
      });

      const recentEmployees = data.map((e) => ({
        ...e,
        department: e.department ?? null,
      }));

      return recentEmployees;
    } catch {
      throw new InternalServerErrorException(
        'Failed to fetch recent employees',
      );
    }
  }
}

import { Prisma } from '@prisma/client';

// =============================
// Me (User)
// =============================
export const meSelect = Prisma.validator<Prisma.UserSelect>()({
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
});

export type MeRaw = Prisma.UserGetPayload<{
  select: typeof meSelect;
}>;

// =============================
// Recent Employees
// =============================
export const recentEmployeeSelect =
  Prisma.validator<Prisma.EmployeeSelect>()({
    id: true,
    firstName: true,
    lastName: true,
    email: true,
    createdAt: true,
    department: {
      select: { name: true },
    },
  });

export type RecentEmployeeRaw = Prisma.EmployeeGetPayload<{
  select: typeof recentEmployeeSelect;
}>;


{/** API Request */}
export type RequestWithUser = {
  user: {
    userId: string;
    email: string;
    role: string;
  };
};


{/** API Response */}
export type MeResponse = Omit<MeRaw, 'employee'> & {
  department: { name: string } | null;
};

export type RecentEmployee = Omit<RecentEmployeeRaw, 'department'> & {
  department: { name: string } | null;
};

export type StatsResponse = {
  employees: number;
  departments: number;
  recentHires: number;
};

export type DashboardResponse = {
  me: MeResponse;
  stats?: StatsResponse;
  recentEmployees?: RecentEmployee[];
};
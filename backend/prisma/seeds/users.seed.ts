import { PrismaClient, Role, Employee } from '@prisma/client';
import * as bcrypt from 'bcrypt';

export async function seedUsers(
  prisma: PrismaClient,
  employees: Employee[]
) {
  const password = await bcrypt.hash('123456', 10);

  await prisma.user.createMany({
    data: [
      {
        firstName: 'Admin',
        lastName: 'User',
        email: 'admin@company.com',
        password,
        role: Role.ADMIN,
      },

      ...employees.slice(0, 5).map((emp) => ({
        firstName: emp.firstName,
        lastName: emp.lastName,
        email: emp.email,
        password,
        role: Role.USER,
        employeeId: emp.id,
      })),
    ],
  });

  console.log(' Users seeded');
}
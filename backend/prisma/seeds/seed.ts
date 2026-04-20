import { PrismaClient } from '@prisma/client';
import { seedDepartments } from './departments.seed';
import { seedEmployees } from './employees.seed';
import { seedUsers } from './users.seed';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding started...');

  await prisma.user.deleteMany();
  await prisma.employee.deleteMany();
  await prisma.department.deleteMany();

  const departments = await seedDepartments(prisma);
  const employees = await seedEmployees(prisma);

  await seedUsers(prisma, employees);

  console.log('🎉 Seeding finished');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
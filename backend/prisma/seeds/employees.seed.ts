import { PrismaClient } from '@prisma/client';

export async function seedEmployees(prisma: PrismaClient) {
  const firstNames = [
    'Ali','Sara','Omar','Fahad','Noura','Hassan','Reem','Abdullah','Lama','Saud',
    'Rakan','Dina','Majed','Huda','Yasser','Amal','Khaled','Noor','Bader','Abeer',
    'Tariq','Rasha','Ziyad','Fatima','Salman','Nadia','Adel','Layla','Hamza','Mariam',
    'Walid','Sahar','Imran','Hind','Zain','Rim','Kareem','Dana','Yousef','Abdulaziz'
  ];

  const lastNames = [
    'Khan','Ahmed','Saleh','Ali','Saad','Yousef','Khalid','Nasser','Adel','Hamad',
    'Faisal','Omar','Salem','Tariq','Ibrahim','Zaid','Rashid','Hani','Sultan','Majid',
    'Nabil','Samir','Karim','Anwar','Jamal','Fadi','Bassam','Osama','Fouad','Rami',
    'Yahya','Bilal','Qasim','Faisal','Adnan','Sami','Tamer','Murad','Harbi','Otaibi'
  ];

  const employeesData = Array.from({ length: 40 }).map((_, i) => {
    const firstName = firstNames[i % firstNames.length];
    const lastName = lastNames[i % lastNames.length];

    return {
      firstName,
      lastName,
      email: `${firstName.toLowerCase()}${i}@company.com`,
      hireDate: new Date(2020 + (i % 5), i % 12, (i % 28) + 1),
      salary: 9000 + (i % 6) * 1000,
      departmentId: null,
    };
  });

  const employees = await Promise.all(
    employeesData.map((emp) =>
      prisma.employee.create({ data: emp })
    )
  );

  console.log(` ${employees.length} Employees seeded`);

  return employees;
}
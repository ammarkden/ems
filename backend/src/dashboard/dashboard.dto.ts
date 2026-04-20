import { ApiProperty } from '@nestjs/swagger';

// =============================
// Department
// =============================
export class DepartmentDto {
  @ApiProperty({ example: 'Engineering' })
  name: string;
}

// =============================
// Me (Current User)
// =============================
export class MeDto {
  @ApiProperty({ example: 'uuid' })
  id: string;

  @ApiProperty({ example: 'Ammar' })
  firstName: string;

  @ApiProperty({ example: 'Abutalip' })
  lastName: string;

  @ApiProperty({ example: 'ammar@example.com' })
  email: string;

  @ApiProperty({ example: 'ADMIN' })
  role: string;

  @ApiProperty({ example: '2026-04-20T07:15:23.710Z' })
  createdAt: Date;

  @ApiProperty({ type: DepartmentDto, nullable: true })
  department: DepartmentDto | null;
}

// =============================
// Stats (Admin Only)
// =============================
export class StatsDto {
  @ApiProperty({ example: 120 })
  employees: number;

  @ApiProperty({ example: 8 })
  departments: number;

  @ApiProperty({ example: 5 })
  recentHires: number;
}

// =============================
// Recent Employees
// =============================
export class RecentEmployeeDto {
  @ApiProperty({ example: 'uuid' })
  id: string;

  @ApiProperty({ example: 'Ali' })
  firstName: string;

  @ApiProperty({ example: 'Khan' })
  lastName: string;

  @ApiProperty({ example: 'ali@company.com' })
  email: string;

  @ApiProperty({ example: '2026-04-20T07:15:23.710Z' })
  createdAt: Date;

  @ApiProperty({ type: DepartmentDto, nullable: true })
  department: DepartmentDto | null;
}

// =============================
// Dashboard Response
// =============================
export class DashboardResponseDto {
  @ApiProperty({ type: MeDto })
  me: MeDto;

  @ApiProperty({ type: StatsDto, required: false })
  stats?: StatsDto;

  @ApiProperty({ type: [RecentEmployeeDto], required: false })
  recentEmployees?: RecentEmployeeDto[];
}
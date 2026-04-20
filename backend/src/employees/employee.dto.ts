import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

// =============================
// Department (nested)
// =============================
export class DepartmentDto {
  @ApiProperty({ example: 'uuid' })
  id: string;

  @ApiProperty({ example: 'Engineering' })
  name: string;
}

// =============================
// Create Employee
// =============================
export class EmployeeDto {
  @ApiProperty({ example: 'Ali' })
  firstName: string;

  @ApiProperty({ example: 'Khan' })
  lastName: string;

  @ApiProperty({ example: 'ali@company.com' })
  email: string;

  @ApiPropertyOptional({ example: 9000 })
  salary?: number;

  @ApiPropertyOptional({ example: '2024-01-01T00:00:00.000Z' })
  hireDate?: Date;

  @ApiPropertyOptional({ example: 'dept-uuid' })
  departmentId?: string;
}

// =============================
// Employee Response (single)
// =============================
export class EmployeeResponse {
  @ApiProperty({ example: 'uuid' })
  id: string;

  @ApiProperty({ example: 'Ali' })
  firstName: string;

  @ApiProperty({ example: 'Khan' })
  lastName: string;

  @ApiProperty({ example: 'ali@company.com' })
  email: string;

  @ApiPropertyOptional({ example: 9000 })
  salary?: number;

  @ApiPropertyOptional({ example: '2024-01-01T00:00:00.000Z' })
  hireDate?: Date;

  @ApiPropertyOptional({ type: () => DepartmentDto })
  department?: DepartmentDto;

  @ApiProperty({ example: '2026-04-20T07:15:23.710Z' })
  createdAt: Date;
}

// =============================
// Employees List Response
// =============================
export class EmployeesListResponseDto {
  @ApiProperty({ type: [EmployeeResponse] })
  data: EmployeeResponse[];

  @ApiProperty({ example: 42 })
  total: number;
}

// =============================
// Find Employees (query params)
// =============================
export class FindEmployeesQueryDto {
  @ApiPropertyOptional({ example: 1, description: 'Page number' })
  page?: number;

  @ApiPropertyOptional({ example: 10, description: 'Items per page' })
  limit?: number;

  @ApiPropertyOptional({ example: 'Ali', description: 'Search by name or email' })
  search?: string;
}

// =============================
// Update Employee
// =============================
export class EmployeeUpdateDto {
  @ApiPropertyOptional({ example: 'Ali' })
  firstName?: string;

  @ApiPropertyOptional({ example: 'Khan' })
  lastName?: string;

  @ApiPropertyOptional({ example: 'ali@company.com' })
  email?: string;

  @ApiPropertyOptional({ example: 9000 })
  salary?: number;

  @ApiPropertyOptional({ example: '2024-01-01T00:00:00.000Z' })
  hireDate?: Date;

  @ApiPropertyOptional({ example: 'dept-uuid', nullable: true })
  departmentId?: string | null;
}

// =============================
// Delete Employee Response
// =============================
export class DeleteEmployeeDto {
  @ApiProperty({ example: 'uuid' })
  id: string;
}

// =============================
// Update Department
// =============================
export class UpdateDepartmentDto {
  @ApiPropertyOptional({ example: 'HR' })
  name?: string;

  @ApiPropertyOptional({ example: ['emp-uuid-1', 'emp-uuid-2'] })
  employeeIds?: string[];
}
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsArray } from 'class-validator';

// =============================
// Employee (Lite)
// =============================
export class EmployeeDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  firstName: string;

  @ApiProperty()
  lastName: string;

  @ApiProperty()
  email: string;

  @ApiPropertyOptional()
  salary?: number;

  @ApiPropertyOptional()
  hireDate?: Date;

  @ApiProperty()
  createdAt: Date;
}

// =============================
// Department Response
// =============================
export class DepartmentDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  name: string;

  @ApiProperty({ type: [EmployeeDto] })
  employees: EmployeeDto[];
}

// =============================
// Query
// =============================
export class FindDepartmentsQueryDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  search?: string;
}

// =============================
// Create
// =============================
export class CreateDepartmentDto {
  @ApiProperty()
  @IsString()
  name: string;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  employeeIds?: string[];
}

// =============================
// Update
// =============================
export class UpdateDepartmentDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  employeeIds?: string[];
}
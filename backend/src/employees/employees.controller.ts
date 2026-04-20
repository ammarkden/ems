import {
  Controller, Get, Post, Body, Param,
  Delete, Patch, Query, Req, UseGuards,
} from '@nestjs/common';
import {
  ApiTags, ApiOperation, ApiResponse,
  ApiBearerAuth, ApiParam,
} from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { Role } from '@prisma/client';
import { RolesGuard } from '../auth/guards/jwt-auth.guard';
import { Roles } from '../auth/decoraters/roles.decorator';
import { EmployeesService } from './employees.service';
import {
  FindEmployeesDto, CreateEmployeeDto, UpdateEmployeeDto,
} from './employees.types';
import { EmployeesListResponseDto, EmployeeResponse, DeleteEmployeeDto } from './employee.dto';
;

type RequestUser = { user: { userId: string } };

@ApiTags('Employees')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Controller('employees')
export class EmployeesController {
  constructor(private readonly employeeServices: EmployeesService) {}

  @Roles(Role.ADMIN)
  @Get()
  @ApiOperation({ summary: 'Get all employees (Admin only)' })
  @ApiResponse({ status: 200, type: EmployeesListResponseDto })
  @ApiResponse({ status: 403, description: 'Forbidden – Admins only' })
  findAll(@Query() query: FindEmployeesDto) {
    return this.employeeServices.findAll(query);
  }

  @Get('me')
  @ApiOperation({ summary: 'Get my employee profile' })
  @ApiResponse({ status: 200, type: EmployeeResponse })
  @ApiResponse({ status: 404, description: 'Employee not found for this user' })
  findMy(@Req() req: RequestUser) {
    return this.employeeServices.findOneByUserId(req.user.userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get employee by ID' })
  @ApiParam({ name: 'id', example: 'emp-uuid' })
  @ApiResponse({ status: 200, type: EmployeeResponse })
  @ApiResponse({ status: 404, description: 'Employee not found' })
  findOne(@Param('id') id: string) {
    return this.employeeServices.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new employee' })
  @ApiResponse({ status: 201, type: EmployeeResponse })
  @ApiResponse({ status: 400, description: 'Email already exists' })
  create(@Body() body: CreateEmployeeDto) {
    return this.employeeServices.create(body);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update employee by ID' })
  @ApiParam({ name: 'id', example: 'emp-uuid' })
  @ApiResponse({ status: 200, type: EmployeeResponse })
  @ApiResponse({ status: 404, description: 'Employee not found' })
  update(@Param('id') id: string, @Body() body: UpdateEmployeeDto) {
    return this.employeeServices.update(id, body);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete employee by ID' })
  @ApiParam({ name: 'id', example: 'emp-uuid' })
  @ApiResponse({ status: 200, type: DeleteEmployeeDto })
  @ApiResponse({ status: 404, description: 'Employee not found' })
  remove(@Param('id') id: string) {
    return this.employeeServices.remove(id);
  }
}
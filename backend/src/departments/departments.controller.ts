import {
  Controller,
  Get,
  Query,
  Req,
  Param,
  Post,
  Body,
  Patch,
  Delete,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
} from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { Role } from '@prisma/client';

import { DepartmentsService } from './departments.service';
import {
  DepartmentDto,
  CreateDepartmentDto,
  UpdateDepartmentDto,
  FindDepartmentsQueryDto,
} from './departments.dto';
import { Roles } from '../auth/decoraters/roles.decorator';
import { RolesGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Departments')
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Controller('departments')
export class DepartmentsController {
  constructor(private readonly service: DepartmentsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all departments' })
  @ApiResponse({ status: 200, type: [DepartmentDto] })
  findAll(@Query() query: FindDepartmentsQueryDto) {
    return this.service.findAll(query);
  }

  @Get('me')
  @ApiOperation({ summary: 'Get my department' })
  findMy(@Req() req: any) {
    return this.service.findOneByUserId(req.user.userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get department by id' })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Roles(Role.ADMIN)
  @Post()
  @ApiOperation({ summary: 'Create department (Admin only)' })
  create(@Body() body: CreateDepartmentDto) {
    return this.service.create(body);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update department' })
  update(@Param('id') id: string, @Body() body: UpdateDepartmentDto) {
    return this.service.update(id, body);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete department' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
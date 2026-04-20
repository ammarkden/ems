import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Request,
  Patch,
  Query,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/guards/jwt-auth.guard';
import {
  FindUsersDto,
  CreateUserDto,
  UpdateUserDto,
  DeleteUserDto,
} from './users.dto';
import { Role } from '@prisma/client';
import { Roles } from '../auth/decoraters/roles.decorator';

type RequestUser = {
  user: {
    userId: string;
    email: string;
    role: Role;
  };
};

@UseGuards(AuthGuard('jwt'), RolesGuard)
@Controller('users')
export class UsersController {
  constructor(private userService: UsersService) {}

  // =============================
  // Get All Users (Admin only)
  // =============================
  @Roles(Role.ADMIN)
  @Get()
  findAll(@Query() query: FindUsersDto) {
    return this.userService.findAll(query);
  }

  // =============================
  // Get Current User
  // =============================
  @Get('me')
  getMe(@Request() req: RequestUser) {
    return this.userService.findOne(req.user.userId);
  }

  // =============================
  // Get User By ID
  // =============================
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.userService.findOne(id);
  }

  // =============================
  // Create User
  // =============================
  @Roles(Role.ADMIN)
  @Post()
  create(@Body() body: CreateUserDto) {
    return this.userService.create(body);
  }

  // =============================
  // Update Current User
  // =============================
  @Patch('me')
  updateMe(@Request() req: RequestUser, @Body() body: UpdateUserDto) {
    return this.userService.update(req.user.userId, body);
  }

  // =============================
  // Update Any User (Admin)
  // =============================
  @Roles(Role.ADMIN)
  @Patch(':id')
  updateById(@Param('id') id: string, @Body() body: UpdateUserDto) {
    return this.userService.update(id, body);
  }

  // =============================
  // Delete User (Admin)
  // =============================
  @Roles(Role.ADMIN)
  @Delete(':id')
  remove(@Param() params: DeleteUserDto) {
    return this.userService.remove(params.id);
  }
}

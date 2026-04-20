import { Role } from "@prisma/client";
import { Type } from "class-transformer";
import { IsOptional, IsNumber, Min, IsString, IsNotEmpty, IsEmail, IsEnum, IsUUID } from "class-validator";

export class FindUsersDto {
  @IsOptional() @Type(() => Number) @IsNumber() @Min(1) page?: number = 1;
  @IsOptional() @Type(() => Number) @IsNumber() @Min(1) limit?: number = 10;
  @IsOptional() @IsString() search?: string;
}

export class CreateUserDto {
  @IsString() @IsNotEmpty() firstName: string;
  @IsString() @IsNotEmpty() lastName: string;
  @IsEmail() email: string;
  @IsString() @IsNotEmpty() password: string;
  @IsOptional() @IsEnum(Role) role?: Role;
  @IsOptional() @IsUUID() employeeId?: string;
}

export class UpdateUserDto {
  @IsOptional() @IsString() @IsNotEmpty() firstName?: string;
  @IsOptional() @IsString() @IsNotEmpty() lastName?: string;
  @IsOptional() @IsEmail() email?: string;
}

export class DeleteUserDto {
  @IsUUID() id: string;
}

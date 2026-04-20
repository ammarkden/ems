import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';
import { Role } from '@prisma/client';

// =============================
// Login Request
// =============================
export class LoginDto {
  @IsEmail()
  @ApiProperty({ example: 'ammar@example.com' })
  email: string;

  @IsString()
  @MinLength(6)
  @ApiProperty({ example: 'password123' })
  password: string;
}

// =============================
// User (Safe Response)
// =============================
export class AuthUserDto {
  @ApiProperty({ example: 'uuid' })
  id: string;

  @ApiProperty({ example: 'Ammar' })
  firstName: string;

  @ApiProperty({ example: 'Abutalip' })
  lastName: string;

  @ApiProperty({ example: 'ammar@example.com' })
  email: string;

  @ApiProperty({ enum: Role, example: Role.ADMIN })
  role: Role;
}

// =============================
// Login Response
// =============================
export class LoginResponseDto {
  @ApiProperty({ example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' })
  access_token: string;

  @ApiProperty({ type: AuthUserDto })
  user: AuthUserDto;
}
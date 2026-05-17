// update-user.dto.ts - CORREGIT
import {
  IsBoolean,
  IsEmail,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';
import { USER_ROLES, USER_KINGDOM } from '../user.model'; // ✅ Sense 'type'

export class UpdateUserDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  name?: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsIn(USER_ROLES)
  role?: string; // ✅ Canviat a string

  @IsOptional()
  @IsBoolean()
  active?: boolean;

  @IsOptional()
  @IsIn(USER_KINGDOM)
  kingdom?: string; // ✅ Canviat a string
}
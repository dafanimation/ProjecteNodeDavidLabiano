// create-user.dto.ts - CORREGIT
import { IsEmail, IsIn, IsNotEmpty, IsString } from 'class-validator';
import { USER_ROLES, USER_KINGDOM } from '../user.model'; // ✅ Sense 'type'

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsEmail()
  email!: string;

  @IsIn(USER_ROLES)
  role!: string; // ✅ Canviat a string

  @IsIn(USER_KINGDOM)
  kingdom!: string; // ✅ Canviat a string
}
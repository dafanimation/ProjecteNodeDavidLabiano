// find-users-query.dto.ts - PAGINACIÓ
import { Transform } from 'class-transformer';
import { IsBoolean, IsIn, IsOptional, IsInt, Min } from 'class-validator';
//import { IsBoolean, IsIn, IsOptional } from 'class-validator';
import { USER_ROLES, USER_KINGDOM } from '../user.model';

export class FindUsersQueryDto {
  @IsOptional()
  @Transform(({ value }) => value === 'true')
  @IsBoolean()
  active?: boolean;

  @IsOptional()
  @IsIn(USER_ROLES)
  role?: string;

  @IsOptional()
  @IsIn(USER_KINGDOM)
  kingdom?: string;

  // Paginació
  @IsOptional()
  @Transform(({ value }) => parseInt(value as string))
  @IsInt()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Transform(({ value }) => parseInt(value as string))
  @IsInt()
  @Min(1)
  limit?: number = 10;
}

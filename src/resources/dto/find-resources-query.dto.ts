// resources/dto/find-resources-query.dto.ts
import { Transform } from 'class-transformer';
import { IsIn, IsOptional, IsString, IsInt, Min } from 'class-validator';
import { RESOURCE_TYPES, RESOURCE_STATUSES } from '../resource.model';

export class FindResourcesQueryDto {
  @IsOptional()
  @IsIn(RESOURCE_TYPES)
  type?: string;

  @IsOptional()
  @IsIn(RESOURCE_STATUSES)
  status?: string;

  @IsOptional()
  @IsString()
  location?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  userId?: number;

  // Paginació
  @IsOptional()
  @Transform(({ value }) => parseInt(value))
  @IsInt()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Transform(({ value }) => parseInt(value))
  @IsInt()
  @Min(1)
  limit?: number = 10;
}

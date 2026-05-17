// resources/dto/update-resource.dto.ts
import {
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsInt,
  Min,
} from 'class-validator';
import { RESOURCE_TYPES, RESOURCE_STATUSES } from '../resource.model';

export class UpdateResourceDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  name?: string;

  @IsOptional()
  @IsIn(RESOURCE_TYPES)
  type?: string;

  @IsOptional()
  @IsIn(RESOURCE_STATUSES)
  status?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  location?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  userId?: number | null; // 👈 Afegir userId per actualitzar l'assignació
}

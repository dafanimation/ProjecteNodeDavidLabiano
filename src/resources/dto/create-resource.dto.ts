// resources/dto/create-resource.dto.ts
import {
  IsIn,
  IsNotEmpty,
  IsString,
  IsOptional,
  IsInt,
  Min,
} from 'class-validator';
import { RESOURCE_TYPES, RESOURCE_STATUSES } from '../resource.model';

export class CreateResourceDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsString()
  @IsNotEmpty()
  location!: string;

  @IsIn(RESOURCE_TYPES)
  type!: string;

  @IsIn(RESOURCE_STATUSES)
  status!: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  userId?: number; // Assignar recurs a un usuari (opcional)
}

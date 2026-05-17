// resource.model.ts
// ============================================
// CONSTANTS I TIPUS (per als DTOs)
// ============================================

import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '../users/user.model';

export const RESOURCE_TYPES = [
  'laptop',
  'room',
  'software',
  'vehicle',
  'book',
] as const;
export const RESOURCE_STATUSES = [
  'available',
  'occupied',
  'maintenance',
  'assigned',
] as const;

export type ResourceType = (typeof RESOURCE_TYPES)[number];
export type ResourceStatus = (typeof RESOURCE_STATUSES)[number];
// ============================================
// ENTITAT DE TYPEORM
// ============================================

@Entity('resources')
export class Resource {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({ type: 'varchar' })
  type!: string;

  @Column({ type: 'varchar' })
  status!: string;

  @Column()
  location!: string;

  @Column({ name: 'createdAt' })
  createdAt!: string;

  // 🔗 RELACIÓ: Molts recursos pertanyen a un usuari
  @ManyToOne(() => User, (user) => user.resources, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'userId' })
  user!: User | null;

  @Column({ nullable: true })
  userId!: number | null;
}

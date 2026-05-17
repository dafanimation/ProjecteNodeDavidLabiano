// users/user.model.ts
import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Resource } from '../resources/resource.model';

export const USER_ROLES = ['admin', 'member'] as const;
export const USER_KINGDOM = [
  'human',
  'machine',
  'elf',
  'animal',
  'plant',
] as const;

export type UserRole = (typeof USER_ROLES)[number];
export type UserKingdom = (typeof USER_KINGDOM)[number];

@Entity({ name: 'users' })
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({ unique: true })
  email!: string;

  @Column({ type: 'varchar', default: 'member' })
  role!: string;

  @Column({ default: true })
  active!: boolean;

  @Column({ name: 'createdAt' })
  createdAt!: string;

  @Column({ type: 'varchar', default: 'human' })
  kingdom!: string;

  // 🔗 RELACIÓ: Un usuari pot tenir molts recursos
  @OneToMany(() => Resource, (resource) => resource.user)
  resources!: Resource[];
}

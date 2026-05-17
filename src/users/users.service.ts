// users/users.service.ts amb paginació
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.model';
import type { CreateUserDto } from './dto/create-user.dto';
import type { FindUsersQueryDto } from './dto/find-users-query.dto';
import type { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async findAll(
    query: FindUsersQueryDto,
  ): Promise<{ data: User[]; total: number }> {
    const { active, role, kingdom, page = 1, limit = 10 } = query;

    const queryBuilder = this.userRepository.createQueryBuilder('user');

    if (active !== undefined) {
      queryBuilder.andWhere('user.active = :active', { active });
    }
    if (role) {
      queryBuilder.andWhere('user.role = :role', { role });
    }
    if (kingdom) {
      queryBuilder.andWhere('user.kingdom = :kingdom', { kingdom });
    }

    // Paginació
    const skip = (page - 1) * limit;
    queryBuilder.skip(skip).take(limit);

    // Ordenar per ID descendent
    queryBuilder.orderBy('user.id', 'DESC');

    const [data, total] = await queryBuilder.getManyAndCount();

    return { data, total };
  }

  async findOne(id: number): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { id },
      relations: ['resources'],
    });

    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }

    return user;
  }

  async create(createUserDto: CreateUserDto): Promise<User> {
    const newUser = this.userRepository.create({
      ...createUserDto,
      active: true,
      createdAt: new Date().toISOString(),
    });

    return this.userRepository.save(newUser);
  }

  async update(id: number, updateUserDto: UpdateUserDto): Promise<User> {
    await this.findOne(id);
    await this.userRepository.update(id, updateUserDto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<User> {
    const user = await this.findOne(id);
    await this.userRepository.delete(id);
    return user;
  }
}

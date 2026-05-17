// resources/resource.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Resource } from './resource.model';
import { User } from '../users/user.model';
import type { CreateResourceDto } from './dto/create-resource.dto';
import type { FindResourcesQueryDto } from './dto/find-resources-query.dto';
import type { UpdateResourceDto } from './dto/update-resource.dto';

@Injectable()
export class ResourceService {
  constructor(
    @InjectRepository(Resource)
    private resourceRepository: Repository<Resource>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async findAll(
    query: FindResourcesQueryDto,
  ): Promise<{ data: Resource[]; total: number }> {
    const { status, location, type, userId, page = 1, limit = 10 } = query;

    const queryBuilder = this.resourceRepository.createQueryBuilder('resource');

    if (status) {
      queryBuilder.andWhere('resource.status = :status', { status });
    }
    if (location) {
      queryBuilder.andWhere('resource.location = :location', { location });
    }
    if (type) {
      queryBuilder.andWhere('resource.type = :type', { type });
    }
    if (userId) {
      queryBuilder.andWhere('resource.userId = :userId', { userId });
    }

    queryBuilder.leftJoinAndSelect('resource.user', 'user');

    const skip = (page - 1) * limit;
    queryBuilder.skip(skip).take(limit);
    queryBuilder.orderBy('resource.id', 'DESC');

    const [data, total] = await queryBuilder.getManyAndCount();

    return { data, total };
  }

  async findOne(id: number): Promise<Resource> {
    const resource = await this.resourceRepository.findOne({
      where: { id },
      relations: ['user'],
    });

    if (!resource) {
      throw new NotFoundException(`Resource with id ${id} not found`);
    }

    return resource;
  }

  async findUserResources(userId: number): Promise<Resource[]> {
    return this.resourceRepository.find({
      where: { userId },
      relations: ['user'],
    });
  }

  async create(createResourceDto: CreateResourceDto): Promise<Resource> {
    const { userId, ...resourceData } = createResourceDto;

    // Verificar si l'usuari existeix (si se n'ha proporcionat un)
    if (userId) {
      const user = await this.userRepository.findOne({ where: { id: userId } });
      if (!user) {
        throw new NotFoundException(`User with id ${userId} not found`);
      }
    }

    const newResource = this.resourceRepository.create({
      ...resourceData,
      userId: userId || null,
      createdAt: new Date().toISOString(),
    });

    return this.resourceRepository.save(newResource);
  }

  async update(
    id: number,
    updateResourceDto: UpdateResourceDto,
  ): Promise<Resource> {
    await this.findOne(id);
    const { userId, ...updateData } = updateResourceDto;
    // Preparar dades per actualitzar
    const dataToUpdate: Partial<Resource> = { ...updateData };
    // Gestionar userId
    if (userId !== undefined) {
      if (userId === null) {
        dataToUpdate.userId = null;
      } else {
        // Verificar que l'usuari existeix
        const user = await this.userRepository.findOne({
          where: { id: userId },
        });
        if (!user) {
          throw new NotFoundException(`User with id ${userId} not found`);
        }
        dataToUpdate.userId = userId;
      }
    }

    await this.resourceRepository.update(id, dataToUpdate);

    return this.findOne(id);
  }

  async remove(id: number): Promise<Resource> {
    const resource = await this.findOne(id);
    await this.resourceRepository.delete(id);
    return resource;
  }
}

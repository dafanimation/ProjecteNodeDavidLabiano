// resources/resources.controller.ts
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CreateResourceDto } from './dto/create-resource.dto';
import { FindResourcesQueryDto } from './dto/find-resources-query.dto';
import { UpdateResourceDto } from './dto/update-resource.dto';
import { ResourceService } from './resource.service';
import { Resource } from './resource.model';
import { AssignResourceDto } from './dto/assign-resource.dto';

@Controller('resources')
export class ResourcesController {
  constructor(private readonly resourceService: ResourceService) {}

  @Get()
  async findAll(@Query() query: FindResourcesQueryDto) {
    const { data, total } = await this.resourceService.findAll(query);
    const { page = 1, limit = 10 } = query;

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        hasNext: page * limit < total,
        hasPrev: page > 1,
      },
    };
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Resource> {
    return this.resourceService.findOne(id);
  }

  @Get('user/:userId')
  async findUserResources(
    @Param('userId', ParseIntPipe) userId: number,
  ): Promise<Resource[]> {
    return this.resourceService.findUserResources(userId);
  }

  @Post()
  async create(
    @Body() createResourceDto: CreateResourceDto,
  ): Promise<Resource> {
    return this.resourceService.create(createResourceDto);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateResourceDto: UpdateResourceDto,
  ): Promise<Resource> {
    return this.resourceService.update(id, updateResourceDto);
  }
  @Patch(':id/assign')
  async assignResource(
    @Param('id', ParseIntPipe) id: number,
    @Body() assignResourceDto: AssignResourceDto,
  ): Promise<Resource> {
    return this.resourceService.update(id, assignResourceDto);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number): Promise<Resource> {
    return this.resourceService.remove(id);
  }
}

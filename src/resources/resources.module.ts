// resources/resources.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ResourcesController } from './resources.controller';
import { ResourceService } from './resource.service';
import { Resource } from './resource.model';
import { User } from '../users/user.model'; // 👈 Importar User

@Module({
  imports: [TypeOrmModule.forFeature([Resource, User])], // 👈 Afegir User
  controllers: [ResourcesController],
  providers: [ResourceService],
})
export class ResourcesModule {}

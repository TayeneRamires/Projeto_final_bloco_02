import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Categoria } from "./categoria/entities/categoria.entity";
import { CategoriaController } from "./categoria/controller/categoria.controller";
import { CategoriaService } from "./categoria/services/categoria.service";


@Module({
  imports: [TypeOrmModule.forFeature([Categoria])],
  controllers: [CategoriaController],
  providers: [CategoriaService],
  exports: [TypeOrmModule, CategoriaService],
})
export class CategoriaModule {}

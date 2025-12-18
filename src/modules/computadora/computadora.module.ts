import { Module } from '@nestjs/common';
import { ComputadoraService } from './computadora.service';
import { ComputadoraController } from './computadora.controller';

@Module({
  controllers: [ComputadoraController],
  providers: [ComputadoraService],
})
export class ComputadoraModule {}

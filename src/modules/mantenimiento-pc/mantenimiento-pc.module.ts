import { Module } from '@nestjs/common';
import { MantenimientoPcService } from './mantenimiento-pc.service';
import { MantenimientoPcController } from './mantenimiento-pc.controller';

@Module({
  controllers: [MantenimientoPcController],
  providers: [MantenimientoPcService],
})
export class MantenimientoPcModule {}

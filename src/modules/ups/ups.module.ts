import { Module } from '@nestjs/common';
import { UpsService } from './ups.service';
import { UpsController } from './ups.controller';

@Module({
  controllers: [UpsController],
  providers: [UpsService],
})
export class UpsModule {}

import { Module } from '@nestjs/common';
import { HumanosController } from './humanos.controller';
import { HumanosService } from './humanos.service';

@Module({
  controllers: [HumanosController],
  providers: [HumanosService],
})
export class HumanosModule {}

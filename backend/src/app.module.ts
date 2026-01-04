import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { HumanosModule } from './humanos/humanos.module';

@Module({
  imports: [HumanosModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

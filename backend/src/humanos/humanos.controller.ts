import { Controller, Get, Query } from '@nestjs/common';
import { HumanosService } from './humanos.service';
import { HumanosResponseDto } from './dto/humanos-response.dto';

@Controller('humanos')
export class HumanosController {
  constructor(private readonly humanosService: HumanosService) {}

  @Get()
  async getHumanos(
    @Query('page') page?: number,
    @Query('nombre') nombre?: string,
  ): Promise<HumanosResponseDto> {
    return this.humanosService.getHumanos(page, nombre);
  }
}
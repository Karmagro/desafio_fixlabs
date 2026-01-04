import { Test, TestingModule } from '@nestjs/testing';
import { HumanosService } from './humanos.service';

describe('HumanosService', () => {
  let service: HumanosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [HumanosService],
    }).compile();

    service = module.get<HumanosService>(HumanosService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

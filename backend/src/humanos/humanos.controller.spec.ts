import { Test, TestingModule } from '@nestjs/testing';
import { HumanosController } from './humanos.controller';

describe('HumanosController', () => {
  let controller: HumanosController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [HumanosController],
    }).compile();

    controller = module.get<HumanosController>(HumanosController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

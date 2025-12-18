import { Test, TestingModule } from '@nestjs/testing';
import { UpsController } from './ups.controller';
import { UpsService } from './ups.service';

describe('UpsController', () => {
  let controller: UpsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UpsController],
      providers: [UpsService],
    }).compile();

    controller = module.get<UpsController>(UpsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

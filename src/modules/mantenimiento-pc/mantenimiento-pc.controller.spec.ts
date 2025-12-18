import { Test, TestingModule } from '@nestjs/testing';
import { MantenimientoPcController } from './mantenimiento-pc.controller';
import { MantenimientoPcService } from './mantenimiento-pc.service';

describe('MantenimientoPcController', () => {
  let controller: MantenimientoPcController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MantenimientoPcController],
      providers: [MantenimientoPcService],
    }).compile();

    controller = module.get<MantenimientoPcController>(MantenimientoPcController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

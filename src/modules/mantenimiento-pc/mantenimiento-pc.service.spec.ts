import { Test, TestingModule } from '@nestjs/testing';
import { MantenimientoPcService } from './mantenimiento-pc.service';

describe('MantenimientoPcService', () => {
  let service: MantenimientoPcService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MantenimientoPcService],
    }).compile();

    service = module.get<MantenimientoPcService>(MantenimientoPcService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

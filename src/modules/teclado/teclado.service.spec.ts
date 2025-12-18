import { Test, TestingModule } from '@nestjs/testing';
import { TecladoService } from './teclado.service';

describe('TecladoService', () => {
  let service: TecladoService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TecladoService],
    }).compile();

    service = module.get<TecladoService>(TecladoService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

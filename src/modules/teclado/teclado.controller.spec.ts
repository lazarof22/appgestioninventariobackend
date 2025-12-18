import { Test, TestingModule } from '@nestjs/testing';
import { TecladoController } from './teclado.controller';
import { TecladoService } from './teclado.service';

describe('TecladoController', () => {
  let controller: TecladoController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TecladoController],
      providers: [TecladoService],
    }).compile();

    controller = module.get<TecladoController>(TecladoController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

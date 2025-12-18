import { Test, TestingModule } from '@nestjs/testing';
import { ImpresoraController } from './impresora.controller';
import { ImpresoraService } from './impresora.service';

describe('ImpresoraController', () => {
  let controller: ImpresoraController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ImpresoraController],
      providers: [ImpresoraService],
    }).compile();

    controller = module.get<ImpresoraController>(ImpresoraController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

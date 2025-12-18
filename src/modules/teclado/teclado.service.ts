import { Injectable } from '@nestjs/common';
import { CreateTecladoDto } from './dto/create-teclado.dto';
import { UpdateTecladoDto } from './dto/update-teclado.dto';

@Injectable()
export class TecladoService {
  create(createTecladoDto: CreateTecladoDto) {
    return 'This action adds a new teclado';
  }

  findAll() {
    return `This action returns all teclado`;
  }

  findOne(id: number) {
    return `This action returns a #${id} teclado`;
  }

  update(id: number, updateTecladoDto: UpdateTecladoDto) {
    return `This action updates a #${id} teclado`;
  }

  remove(id: number) {
    return `This action removes a #${id} teclado`;
  }
}

import { Injectable } from '@nestjs/common';
import { CreateImpresoraDto } from './dto/create-impresora.dto';
import { UpdateImpresoraDto } from './dto/update-impresora.dto';

@Injectable()
export class ImpresoraService {
  create(createImpresoraDto: CreateImpresoraDto) {
    return 'This action adds a new impresora';
  }

  findAll() {
    return `This action returns all impresora`;
  }

  findOne(id: number) {
    return `This action returns a #${id} impresora`;
  }

  update(id: number, updateImpresoraDto: UpdateImpresoraDto) {
    return `This action updates a #${id} impresora`;
  }

  remove(id: number) {
    return `This action removes a #${id} impresora`;
  }
}

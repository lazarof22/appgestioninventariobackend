import { Injectable } from '@nestjs/common';
import { CreateComputadoraDto } from './dto/create-computadora.dto';
import { UpdateComputadoraDto } from './dto/update-computadora.dto';

@Injectable()
export class ComputadoraService {
  create(createComputadoraDto: CreateComputadoraDto) {
    return 'This action adds a new computadora';
  }

  findAll() {
    return `This action returns all computadora`;
  }

  findOne(id: number) {
    return `This action returns a #${id} computadora`;
  }

  update(id: number, updateComputadoraDto: UpdateComputadoraDto) {
    return `This action updates a #${id} computadora`;
  }

  remove(id: number) {
    return `This action removes a #${id} computadora`;
  }
}

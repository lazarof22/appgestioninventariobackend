import { Injectable } from '@nestjs/common';
import { CreateMantenimientoPcDto } from './dto/create-mantenimiento-pc.dto';
import { UpdateMantenimientoPcDto } from './dto/update-mantenimiento-pc.dto';

@Injectable()
export class MantenimientoPcService {
  create(createMantenimientoPcDto: CreateMantenimientoPcDto) {
    return 'This action adds a new mantenimientoPc';
  }

  findAll() {
    return `This action returns all mantenimientoPc`;
  }

  findOne(id: number) {
    return `This action returns a #${id} mantenimientoPc`;
  }

  update(id: number, updateMantenimientoPcDto: UpdateMantenimientoPcDto) {
    return `This action updates a #${id} mantenimientoPc`;
  }

  remove(id: number) {
    return `This action removes a #${id} mantenimientoPc`;
  }
}

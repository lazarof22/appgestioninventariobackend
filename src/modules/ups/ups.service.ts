import { Injectable } from '@nestjs/common';
import { CreateUpDto } from './dto/create-up.dto';
import { UpdateUpDto } from './dto/update-up.dto';

@Injectable()
export class UpsService {
  create(createUpDto: CreateUpDto) {
    return 'This action adds a new up';
  }

  findAll() {
    return `This action returns all ups`;
  }

  findOne(id: number) {
    return `This action returns a #${id} up`;
  }

  update(id: number, updateUpDto: UpdateUpDto) {
    return `This action updates a #${id} up`;
  }

  remove(id: number) {
    return `This action removes a #${id} up`;
  }
}

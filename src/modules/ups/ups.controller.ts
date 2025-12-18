import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { UpsService } from './ups.service';
import { CreateUpDto } from './dto/create-up.dto';
import { UpdateUpDto } from './dto/update-up.dto';

@Controller('ups')
export class UpsController {
  constructor(private readonly upsService: UpsService) {}

  @Post()
  create(@Body() createUpDto: CreateUpDto) {
    return this.upsService.create(createUpDto);
  }

  @Get()
  findAll() {
    return this.upsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.upsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUpDto: UpdateUpDto) {
    return this.upsService.update(+id, updateUpDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.upsService.remove(+id);
  }
}

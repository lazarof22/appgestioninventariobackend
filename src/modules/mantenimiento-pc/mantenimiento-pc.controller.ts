import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { MantenimientoPcService } from './mantenimiento-pc.service';
import { CreateMantenimientoPcDto } from './dto/create-mantenimiento-pc.dto';
import { UpdateMantenimientoPcDto } from './dto/update-mantenimiento-pc.dto';

@Controller('mantenimiento-pc')
export class MantenimientoPcController {
  constructor(private readonly mantenimientoPcService: MantenimientoPcService) {}

  @Post()
  create(@Body() createMantenimientoPcDto: CreateMantenimientoPcDto) {
    return this.mantenimientoPcService.create(createMantenimientoPcDto);
  }

  @Get()
  findAll() {
    return this.mantenimientoPcService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.mantenimientoPcService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateMantenimientoPcDto: UpdateMantenimientoPcDto) {
    return this.mantenimientoPcService.update(+id, updateMantenimientoPcDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.mantenimientoPcService.remove(+id);
  }
}

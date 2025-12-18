import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ImpresoraService } from './impresora.service';
import { CreateImpresoraDto } from './dto/create-impresora.dto';
import { UpdateImpresoraDto } from './dto/update-impresora.dto';

@Controller('impresora')
export class ImpresoraController {
  constructor(private readonly impresoraService: ImpresoraService) {}

  @Post()
  create(@Body() createImpresoraDto: CreateImpresoraDto) {
    return this.impresoraService.create(createImpresoraDto);
  }

  @Get()
  findAll() {
    return this.impresoraService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.impresoraService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateImpresoraDto: UpdateImpresoraDto) {
    return this.impresoraService.update(+id, updateImpresoraDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.impresoraService.remove(+id);
  }
}

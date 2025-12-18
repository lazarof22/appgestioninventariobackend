import { PartialType } from '@nestjs/mapped-types';
import { CreateMantenimientoPcDto } from './create-mantenimiento-pc.dto';

export class UpdateMantenimientoPcDto extends PartialType(CreateMantenimientoPcDto) {}

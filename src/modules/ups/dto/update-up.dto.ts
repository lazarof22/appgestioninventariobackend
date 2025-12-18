import { PartialType } from '@nestjs/mapped-types';
import { CreateUpDto } from './create-up.dto';

export class UpdateUpDto extends PartialType(CreateUpDto) {}

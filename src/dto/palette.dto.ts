import { Expose, Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { ColorDto } from './color.dto';

export class PaletteDto {
  @ApiProperty({ example: 1 })
  @Expose()
  id!: number;

  @ApiProperty({ example: 'Осенняя палитра' })
  @Expose()
  name!: string;

  @ApiProperty({ type: () => [ColorDto], description: 'Список цветов палитры' })
  @Type(() => ColorDto)
  @Expose()
  colors!: ColorDto[];
}

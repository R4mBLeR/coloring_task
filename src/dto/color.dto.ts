import { Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class ColorDto {
  @ApiProperty({ example: 1, description: 'ID цвета' })
  @Expose()
  id!: number;

  @ApiProperty({ example: '#FF5733', description: 'HEX код цвета' })
  @Expose()
  hex_color!: `#${string}`;

  @ApiProperty({ example: 150, description: 'Цена цвета' })
  @Expose()
  price!: number;
}

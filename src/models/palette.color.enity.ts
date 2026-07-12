import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
import { IsHexColor } from 'class-validator';

@Entity('palette_colors')
export class PaletteColor {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 7 })
  @IsHexColor()
  hex_color!: `#${string}`;

  @Column({ name: 'palette_id' })
  palette_id!: number;

  @Column({ default: 0 })
  price!: number;
}

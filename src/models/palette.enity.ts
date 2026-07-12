import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('palettes')
export class Palette {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;
}

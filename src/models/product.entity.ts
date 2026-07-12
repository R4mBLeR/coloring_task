import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  OneToMany,
  ManyToMany,
  JoinTable,
  JoinColumn,
} from 'typeorm';
import { WarehouseStock } from './warehouse-stocks.entity';
import { PaletteColor } from './palette.color.enity';
import { Palette } from './palette.enity';

@Entity('product')
export class Product {
  @Column({ unique: true })
  article!: string;

  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  blind_id!: number;

  @Column()
  brand_id!: number;

  @Column()
  category_id!: number;

  @Column()
  connection_tag_id!: number;

  @Column()
  count!: number;

  @Column()
  country_id!: number;

  @Column()
  expense!: number;

  @Column()
  is_active!: boolean;

  @Column()
  is_coloring!: boolean;

  @Column()
  length_cm!: number;

  @Column()
  main_variant_id!: number;

  @Column({ nullable: true })
  package_height_mm!: number;

  @Column({ nullable: true })
  package_length_mm!: number;

  @Column({ nullable: true })
  package_width_mm!: number;

  @Column()
  price!: number;

  @Column()
  rating!: number;

  @Column()
  sale_id!: number;

  @Column()
  units_per_product!: number;

  @Column()
  volume!: number;

  @Column()
  weight!: number;

  @Column()
  color_hex!: string;

  @Column()
  delivery_duration!: Date;

  @Column()
  drying_time!: Date;

  @Column()
  base!: string;

  @Column()
  color_name!: string;

  @Column()
  description!: string;

  @Column()
  meta_description!: string;

  @Column()
  meta_title!: string;

  @Column()
  models!: string;

  @Column()
  preview_image_url!: string;

  @Column()
  title!: string;

  @Column('text', { array: true })
  images!: string[];

  @Column()
  created_at!: string;

  @OneToMany(() => WarehouseStock, (stock) => stock.product)
  stocks: WarehouseStock[];

  @ManyToMany(() => Palette)
  @JoinTable({
    name: 'product_palettes',
    joinColumn: {
      name: 'product_id',
      referencedColumnName: 'id',
    },
    inverseJoinColumn: {
      name: 'palette_id',
      referencedColumnName: 'id',
    },
  })
  palettes: Palette[];
}

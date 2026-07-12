import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  Index,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Product } from './product.entity';

@Entity('warehouse_stocks')
@Index(['product_id', 'warehouse_id'], { unique: true })
export class WarehouseStock {
  @PrimaryGeneratedColumn()
  id!: number;

  @Index()
  @Column()
  product_id: number;

  @Index()
  @Column()
  warehouse_id: number;

  @Column({ default: 0 })
  quantity: number;

  @ManyToOne(() => Product, (product) => product.stocks)
  @JoinColumn({ name: 'product_id' })
  product: Product;
}

import { ApiProperty } from '@nestjs/swagger';

export class AddStockDto {
  @ApiProperty({ example: 1 })
  product_id!: number;

  @ApiProperty({ example: 1 })
  warehouse_id!: number;

  @ApiProperty({ example: 5 })
  quantity!: number;
}

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WarehouseController } from 'controllers/warehouse.controller';
import { WarehouseStock } from 'models/warehouse-stocks.entity';
import { WarehouseService } from 'services/warehouse.service';

@Module({
  imports: [TypeOrmModule.forFeature([WarehouseStock])],
  controllers: [WarehouseController],
  providers: [WarehouseService],
})
export class WarehouseModule {}

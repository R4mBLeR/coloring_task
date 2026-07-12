import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { AddStockDto } from 'dto/add.stock.dto';
import { WarehouseService } from 'services/warehouse.service';

@Controller('warehouses')
export class WarehouseController {
  constructor(private readonly warehouseService: WarehouseService) {}

  @Post('add_stock')
  async addStock(@Body() stockDto: AddStockDto) {
    return await this.warehouseService.addStock(stockDto);
  }

  @Get('get_product_stocks/:id')
  async getProductStocks(@Param('id') id: number) {
    return await this.warehouseService.getProductStocks(id);
  }

  @Get('get_product_stocks_in_warehouses/:id')
  async getProductStocksInWarehouses(@Param('id') id: number) {
    return await this.warehouseService.getProductStocksInWarehouses(id);
  }
}

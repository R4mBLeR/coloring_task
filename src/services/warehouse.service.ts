import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { AddStockDto } from 'dto/add.stock.dto';
import Redis from 'ioredis';
import { WarehouseStock } from 'models/warehouse-stocks.entity';
import { Repository } from 'typeorm';

@Injectable()
export class WarehouseService {
  constructor(
    @InjectRepository(WarehouseStock)
    private warehouseStockRepository: Repository<WarehouseStock>,
    @Inject('REDIS_CLIENT') private readonly redisClient: Redis,
  ) {}

  // async getStocksForProduct(productId: number) {
  //   stocks = await this.warehouseStockRepository.find({
  //     where: { productId: productId },
  //   });
  // }

  async addStock(stockDto: AddStockDto): Promise<WarehouseStock> {
    const currentStock = await this.redisClient.hget(
      `table:product:${stockDto.product_id}:stock`,
      `${stockDto.warehouse_id}`,
    );
    if (!currentStock) {
      const stock = await this.warehouseStockRepository.save(stockDto);

      await this.redisClient.hset(
        `table:product:${stockDto.product_id}:stock`,
        stockDto.warehouse_id.toString(),
        stockDto.quantity.toString(),
      );
      return stock;
    } else {
      const dbStock = await this.warehouseStockRepository.findOne({
        where: {
          product_id: stockDto.product_id,
          warehouse_id: stockDto.warehouse_id,
        },
      });

      if (!dbStock) {
        const stock = await this.warehouseStockRepository.save(stockDto);
        await this.redisClient.hset(
          `table:product:${stockDto.product_id}:stock`,
          stockDto.warehouse_id.toString(),
          stockDto.quantity.toString(),
        );
        return stock;
      }

      const newQuantity = Number(dbStock.quantity) + stockDto.quantity;

      await this.redisClient.hset(
        `table:product:${stockDto.product_id}:stock`,
        stockDto.warehouse_id.toString(),
        newQuantity.toString(),
      );

      dbStock.quantity = newQuantity;

      return await this.warehouseStockRepository.save(dbStock);
    }
  }

  async getProductStocks(id: number): Promise<number> {
    const productsStocks = await this.redisClient.hgetall(
      `table:product:${id}:stock`,
    );
    if (Object.keys(productsStocks).length === 0) {
      throw new NotFoundException(`No stock data for product ${id}`);
    }
    let totalSum = 0;
    for (const [warehouseId, quantityStr] of Object.entries(productsStocks)) {
      totalSum += Number(quantityStr);
    }
    return totalSum;
  }

  async getProductStocksInWarehouses(
    id: number,
  ): Promise<Record<string, string>> {
    const productsStocks = await this.redisClient.hgetall(
      `table:product:${id}:stock`,
    );
    if (Object.keys(productsStocks).length === 0) {
      throw new NotFoundException(`No stock data for product ${id}`);
    }
    return productsStocks;
  }
}

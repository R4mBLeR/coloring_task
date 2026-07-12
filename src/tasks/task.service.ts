import {
  Inject,
  Injectable,
  Logger,
  OnApplicationBootstrap,
} from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import Redis from 'ioredis';
import { WarehouseStock } from 'models/warehouse-stocks.entity';
import { Repository } from 'typeorm';

@Injectable()
export class TaskService implements OnApplicationBootstrap {
  private readonly logger = new Logger(TaskService.name);
  constructor(
    @InjectRepository(WarehouseStock)
    private warehouseStockRepository: Repository<WarehouseStock>,
    @Inject('REDIS_CLIENT') private readonly redisClient: Redis,
  ) {}
  async onApplicationBootstrap() {
    await this.cacheStocks();
  }

  @Cron(CronExpression.EVERY_30_MINUTES)
  async cacheStocks() {
    const totalCount = await this.warehouseStockRepository.count();
    const chunkSize = 5000;

    for (let i = 0; i < totalCount; i += chunkSize) {
      const stocksChunk = await this.warehouseStockRepository.find({
        skip: i,
        take: chunkSize,
        order: { id: 'ASC' },
      });

      const pipeline = this.redisClient.pipeline();

      for (const stock of stocksChunk) {
        const redisKey = `table:product:${stock.product_id}:stock`;

        pipeline.hset(
          redisKey,
          stock.warehouse_id.toString(),
          stock.quantity.toString(),
        );
      }

      await pipeline.exec();
    }

    this.logger.log('Кэширование успешно завершено!');
  }
}

import { Module, Global } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AppController } from 'controllers/app.controller';
import { Product } from 'models/product.entity';
import { WarehouseStock } from 'models/warehouse-stocks.entity';
import { ProductModule } from 'modules/product.module';
import { AppService } from 'services/app.service';
import Redis from 'ioredis';
import { ScheduleModule } from '@nestjs/schedule';
import { TaskService } from 'tasks/task.service';
import { WarehouseModule } from 'modules/warehouse.module';
import { PaletteColor } from 'models/palette.color.enity';
import { ColorModule } from 'modules/color.module';
import { Palette } from 'models/palette.enity';

@Global()
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: process.env.NODE_ENV === 'production' ? '.env' : '.env.dev',
    }),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        database: config.get('DB_NAME', 'mydb'),
        entities: [Product, WarehouseStock, Palette, PaletteColor],
        host: config.get('DB_HOST', 'postgres'),
        port: config.get('DB_PORT', 5432),
        username: config.get('DB_USER', 'postgres'),
        password: config.get('DB_PASSWORD', 'postgres'),
        synchronize: false,
        migrations: [__dirname + '/migrations/*{.ts,.js}'],
        logging: true,
      }),
    }),

    ScheduleModule.forRoot(),
    TypeOrmModule.forFeature([WarehouseStock]),
    ProductModule,
    WarehouseModule,
    ColorModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: 'REDIS_CLIENT',
      useFactory: (config: ConfigService) => {
        return new Redis({
          host: config.get('REDIS_HOST', 'redis'),
          port: config.get('REDIS_PORT', 6379),
          password: config.get('REDIS_PASSWORD'),
        });
      },
      inject: [ConfigService],
    },
    TaskService,
  ],
  exports: ['REDIS_CLIENT'],
})
export class AppModule {}

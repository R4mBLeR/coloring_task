import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import { PaletteDto } from 'dto/Palette.dto';
import Redis from 'ioredis';
import { PaletteColor } from 'models/palette.color.enity';
import { Palette } from 'models/palette.enity';
import { Repository } from 'typeorm';

@Injectable()
export class ColorService {
  constructor(
    @InjectRepository(PaletteColor)
    private paletteColorRepository: Repository<PaletteColor>,
    @InjectRepository(Palette)
    private paletteRepository: Repository<Palette>,
    @Inject('REDIS_CLIENT') private readonly redisClient: Redis,
  ) {}

  async getPaletteById(palette_id: number): Promise<PaletteDto> {
    const palette = await this.redisClient.get(`table:palettes:${palette_id}`);
    if (!palette || Object.keys(palette).length === 0) {
      const dbPalette = await this.paletteRepository
        .createQueryBuilder('palette')
        .leftJoinAndMapMany(
          'palette.colors',
          PaletteColor,
          'color',
          'color.palette_id = palette.id',
        )
        .where('palette.id = :id', { id: palette_id })
        .getOne();
      if (!dbPalette) {
        throw new NotFoundException('this palette dont exists');
      }
      const existsPalette = plainToInstance(PaletteDto, dbPalette, {
        excludeExtraneousValues: true,
      });
      const redisKey = `table:palettes:${palette_id}`;

      await this.redisClient.setex(
        redisKey,
        3600,
        JSON.stringify(existsPalette),
      );

      return existsPalette;
    }
    return plainToInstance(PaletteDto, JSON.parse(palette));
  }
}

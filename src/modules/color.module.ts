import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ColorController } from 'controllers/color.controller';
import { PaletteColor } from 'models/palette.color.enity';
import { Palette } from 'models/palette.enity';
import { ColorService } from 'services/color.service';

@Module({
  imports: [TypeOrmModule.forFeature([PaletteColor, Palette])],
  controllers: [ColorController],
  providers: [ColorService],
})
export class ColorModule {}

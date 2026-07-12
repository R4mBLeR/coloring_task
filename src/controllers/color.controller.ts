import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { PaletteDto } from 'dto/Palette.dto';
import { ColorService } from 'services/color.service';

@Controller('colors')
export class ColorController {
  constructor(private readonly paletteColorService: ColorService) {}

  @Get('get_palette_by_id/:id')
  async getPaletteById(@Param('id') id: number): Promise<PaletteDto> {
    return await this.paletteColorService.getPaletteById(id);
  }
}

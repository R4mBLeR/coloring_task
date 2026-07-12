import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { CreateProductDto } from 'dto/create.product.dto';
import { ProductService } from 'services/product.service';

@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get('/:limit')
  async getProducts(@Param('limit') limit: number) {
    return await this.productService.getProductsByLimit(limit);
  }

  @Get('get_by_id/:id')
  async getProductById(@Param('id') id: number) {
    return await this.productService.getProductById(id);
  }

  @Get('get_by_article/:article')
  async getProductByArticle(@Param('article') article: string) {
    return await this.productService.getProductByArticle(article);
  }

  @Post('add_product')
  async addProduct(@Body() productDto: CreateProductDto) {
    return await this.productService.addProduct(productDto);
  }

  @Delete('remove_product/:article')
  async removeProduct(@Param('article') article: string) {
    return await this.productService.removeProduct(article);
  }
}

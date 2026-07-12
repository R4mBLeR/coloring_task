import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateProductDto } from 'dto/create.product.dto';
import { Product } from 'models/product.entity';
import { Between, Repository } from 'typeorm';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
  ) {}

  async getProductsByLimit(limit: number): Promise<Product[]> {
    if (limit > 100) {
      throw new ConflictException('to many items to get');
    }
    return await this.productRepository.find({
      where: { id: Between(0, limit) },
    });
  }

  async getProductById(id: number): Promise<Product> {
    const product = await this.productRepository.findOne({
      where: { id: id },
      relations: { palettes: true },
    });
    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    return product;
  }

  async getProductByArticle(article: string): Promise<Product> {
    const product = await this.productRepository.findOne({
      where: { article: article },
      relations: { palettes: true },
    });

    if (!product) {
      throw new NotFoundException(`Product with article ${article} not found`);
    }
    return product;
  }

  async addProduct(product: CreateProductDto): Promise<Product> {
    try {
      return await this.productRepository.save(product);
    } catch (err) {
      console.log(err);
      throw new ConflictException(
        'Product with current id or article is exists',
      );
    }
  }

  async removeProduct(article: string) {
    const result = await this.productRepository.delete({ article });

    if (result.affected === 0) {
      throw new NotFoundException(`Product with article ${article} not found`);
    }

    return {
      affected: result.affected,
    };
  }
}

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Category, CategoryDocument } from './schemas/category.schema';
import { CreateCategoryDto } from './dto/create-category.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectModel(Category.name) private categoryModel: Model<CategoryDocument>,
  ) {}

  async create(createCategoryDto: CreateCategoryDto): Promise<Category> {
    const category = new this.categoryModel(createCategoryDto);
    return category.save();
  }

  async findAll(): Promise<Category[]> {
    return this.categoryModel.find().exec();
  }

  async findOne(id: string): Promise<Category> {
    const category = await this.categoryModel.findById(id).exec();
    if (!category) throw new NotFoundException(`Category with ID ${id} not found`);
    return category;
  }

  async update(id: string, CreateCategoryDto: CreateCategoryDto): Promise<Category> {
    const category = await this.categoryModel.findByIdAndUpdate(id, CreateCategoryDto, {
      new: true,
      runValidators: true,
    }).exec();

    if (!category) throw new NotFoundException(`Category with ID ${id} not found`);
    return category;
  }

  async remove(id: string): Promise<{ message: string }> {
    const category = await this.categoryModel.findByIdAndDelete(id).exec();
    if (!category) throw new NotFoundException(`Category with ID ${id} not found`);
    return { message: 'Category deleted successfully' };
  }
}

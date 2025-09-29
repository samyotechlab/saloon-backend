// providers.controller.ts
import {
  Controller,
  Post,
  Get,
  Put,
  Delete,
  Param,
  Body,
  UploadedFile,
  UseInterceptors,
  Query,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { CreateProviderDto } from './dto/create-provider.dto';
import { UpdateProviderDto } from './dto/update-provider.dto';
import { extname } from 'path';
import { ProvidersService } from './provider.service';

@Controller('providers')
export class ProvidersController {
  constructor(private readonly providersService: ProvidersService) {}

  @Post()
  @UseInterceptors(
    FileInterceptor('image', {
      storage: diskStorage({
        destination: './uploads/providers',
        filename: (req, file, cb) => {
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, `${uniqueSuffix}${extname(file.originalname)}`);
        },
      }),
    }),
  )
  async create(
    @Body() createProviderDto: CreateProviderDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.providersService.create({
      ...createProviderDto,
      image: file ? file.filename : '',
    });
  }

  @Get()
  async findAll() {
    return this.providersService.findAll();
  }
  @Get('category')
  async findByCategory(@Query('categoryId') categoryId: string) {
    return this.providersService.categoryWiseProviders(categoryId);
  }
  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.providersService.findOne(id);
  }

  @Put(':id')
  @UseInterceptors(
    FileInterceptor('image', {
      storage: diskStorage({
        destination: './uploads/providers',
        filename: (req, file, cb) => {
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, `${uniqueSuffix}${extname(file.originalname)}`);
        },
      }),
    }),
  )
  update(
    @Param('id') id: string,
    @Body() updateProviderDto: UpdateProviderDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    return this.providersService.update(id, {
      ...updateProviderDto,
      ...(file && { image: file.filename }),
    });
  }

  @Post('login')
  login(@Body() loginProviderDto: { email: string; password: string }) {
    return this.providersService.login(loginProviderDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.providersService.remove(id);
  }
}

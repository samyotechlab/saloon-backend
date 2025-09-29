import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateProviderDto } from './dto/create-provider.dto';
import { UpdateProviderDto } from './dto/update-provider.dto';
import { Provider } from './schemas/provider.schema';
import * as bcrypt from 'bcrypt';
import { LoginAdminDto } from 'src/admin/dto/login-admin.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class ProvidersService {
  constructor(
    @InjectModel(Provider.name) private providerModel: Model<Provider>,
    private jwtService: JwtService,
  ) {}

  async create(
    createProviderDto: CreateProviderDto & { image?: string },
  ): Promise<Provider> {
    const hashedPassword = await bcrypt.hash(createProviderDto.password, 10);
    const newProvider = new this.providerModel({
      ...createProviderDto,
      password: hashedPassword,
      image: createProviderDto.image,
    });
    return newProvider.save();
  }

  async login(loginProviderDto: LoginAdminDto) {
    const { email, password } = loginProviderDto;
    const provider = await this.providerModel.findOne({ email });
    if (!provider) {
      throw new NotFoundException(`Provider with email ${email} not found`);
    }
    const isMatch = await bcrypt.compare(password, provider.password);
    if (!isMatch) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = {
      sub: provider._id,
      email: provider.email,
      role: provider.role,
    };
    const token = this.jwtService.sign(payload);

    return {
      message: 'Login successful',
      token,
      provider: {
        id: provider._id,
        username: provider.businessName,
        email: provider.email,
        role: provider.role,
      },
    };
  }

  async findAll(): Promise<Provider[]> {
    return this.providerModel.find();
  }

  async findOne(id: string): Promise<Provider> {
    const provider = await this.providerModel.findById(id);
    if (!provider) {
      throw new NotFoundException(`Provider with id ${id} not found`);
    }
    return provider;
  }

  async update(
    id: string,
    updateProviderDto: UpdateProviderDto & { image?: string },
  ): Promise<Provider> {
    const updated = await this.providerModel
      .findByIdAndUpdate(id, updateProviderDto, { new: true })
      .exec();
    if (!updated) {
      throw new NotFoundException(`Provider with id ${id} not found`);
    }
    return updated;
  }

  async remove(id: string): Promise<void> {
    const result = await this.providerModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException(`Provider with id ${id} not found`);
    }
  }

  async categoryWiseProviders(categoryId: string): Promise<Provider[]> {
    return this.providerModel.find({ categoryId: categoryId });
  }
}

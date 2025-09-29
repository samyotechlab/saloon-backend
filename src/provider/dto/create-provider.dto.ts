import {
  IsNotEmpty,
  IsString,
  IsEnum,
  MinLength,
  IsArray,
} from 'class-validator';

export class CreateProviderDto {
  @IsNotEmpty()
  @IsString()
  businessName: string;

  @IsNotEmpty()
  @IsString()
  owner: string;

  @IsNotEmpty()
  @IsString()
  categoryId: string;

  @IsNotEmpty()
  @IsString()
  categoryName: string;

  @IsArray()
  @IsString({ each: true })
  serviceIds: string[]; // multiple services

  @IsNotEmpty()
  @IsString()
  address: string;

  @IsNotEmpty()
  @IsString()
  city: string;
  @IsNotEmpty()
  @IsString()
  state: string;
  @IsNotEmpty()
  @IsString()
  country: string;
  @IsNotEmpty()
  @IsString()
  openingTime: string;

  @IsNotEmpty()
  @IsString()
  closingTime: string;

  @IsEnum(['active', 'inactive'])
  status: string;

  @IsNotEmpty()
  @IsString()
  serviceCharge: string;

  @IsNotEmpty()
  @MinLength(6)
  password: string;
  @IsNotEmpty()
  @IsString()
  image: string;
}

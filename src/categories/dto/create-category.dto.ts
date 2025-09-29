import { IsNotEmpty, IsString, IsIn } from 'class-validator';

export class CreateCategoryDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsString()
  icon: string;

  @IsNotEmpty()
  @IsString()
  description: string;

  @IsIn(['active', 'inactive'])
  status: string;
}

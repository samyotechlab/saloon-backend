// src/booking/dto/create-booking.dto.ts
import { IsString, IsNotEmpty, IsDateString, IsOptional } from 'class-validator';

export class CreateBookingDto {
  @IsString()
  @IsNotEmpty()
  providerId: string;

  @IsString()
  @IsNotEmpty()
  providerName: string;

  @IsString()
  @IsNotEmpty()
  userId: string;

  @IsString()
  @IsNotEmpty()
  userName: string;

  @IsString()
  @IsNotEmpty()
  serviceName: string;

  @IsString()
  @IsNotEmpty()
  serviceId: string;

  @IsDateString()
  bookingDate: Date;

  @IsString()
  @IsNotEmpty()
  bookingTime: string;

  @IsString()
  @IsOptional()
  status?: string;
}

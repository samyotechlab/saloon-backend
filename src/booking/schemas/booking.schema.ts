// src/booking/schemas/booking.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type BookingDocument = Booking & Document;

@Schema({ timestamps: true })
export class Booking {
  @Prop({ required: true })
  providerId: string;

  @Prop({ required: true })
  providerName: string;

  @Prop({ required: true })
  userId: string;

  @Prop({ required: true })
  userName: string;

  @Prop({ required: true })
  serviceName: string;

  @Prop({ required: true })
  serviceId: string;

  @Prop({ required: true })
  bookingDate: Date;

  @Prop({ required: true })
  bookingTime: string;

  @Prop({ default: 'pending', enum: ['pending', 'confirmed', 'completed', 'cancelled'] })
  status: string;
}

export const BookingSchema = SchemaFactory.createForClass(Booking);

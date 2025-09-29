import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Provider extends Document {
  @Prop({ required: true })
  businessName: string;

  @Prop({ required: true })
  owner: string;

  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ type: Types.ObjectId, ref: 'Category', required: true })
  categoryId: Types.ObjectId;

  @Prop({ required: true })
  categoryName: string;

  @Prop({ type: [String], default: [] })
  serviceIds: string[];

  @Prop({ required: true })
  address: string;

  @Prop({ required: true })
  openingTime: string;

  @Prop({ required: true })
  closingTime: string;

  @Prop({ default: 'active', enum: ['active', 'inactive'] })
  status: string;

  @Prop({ default: '0', required: true })
  serviceCharge: string;

  @Prop({ default: 'provider' })
  role: string;

  @Prop({ required: true })
  city: string;

  @Prop({ required: true })
  state: string;

  @Prop({ required: true })
  country: string;

  @Prop({ type: [{ type: Types.ObjectId, ref: 'Booking' }], default: [] })
  bookingIds: Types.ObjectId[];

  @Prop({ required: true, minlength: 6 })
  password: string;
  @Prop({ required: true })
  image: string;
}

export const ProviderSchema = SchemaFactory.createForClass(Provider);

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ServiceDocument = Service & Document;

@Schema({ timestamps: true })
export class Service {
  @Prop({ required: true })
  categoryId: string;   // from Category

  @Prop({ required: true })
  categoryName: string; // from Category

  @Prop({ required: true })
  name: string;         // Service name

  @Prop()
  description: string;  // Optional description

  @Prop({ required: true })
  duration: number;     // Service duration in minutes

  @Prop({ required: true })
  price: number;        // Service price

  @Prop({ default: 'active' })
  status: string;       // active/inactive
}

export const ServiceSchema = SchemaFactory.createForClass(Service);

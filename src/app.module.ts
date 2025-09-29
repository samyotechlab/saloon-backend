import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { AdminModule } from './admin/admin.module';
import { CategoriesModule } from './categories/categories.module';
import { ProvidersModule } from './provider/providers.module';
import { BookingModule } from './booking/booking.module';
import { ServiceModule } from './service/service.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';

@Module({
  imports: [
      ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'uploads'),
      serveRoot: '/uploads',
    }),
    MongooseModule.forRoot('mongodb+srv://prince146verma_db_user:qTzwaUvlbGQoJ3WW@cluster0.ulu03zc.mongodb.net/saloon'),
    UsersModule,
    AuthModule,
    AdminModule,
    CategoriesModule,
    ProvidersModule,
    BookingModule,  
    ServiceModule
  ],
})
export class AppModule {}

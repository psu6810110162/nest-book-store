import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import * as Joi from 'joi';
import { BookModule } from './book/book.module';
import { BookCategoryModule } from './book-category/book-category.module';
import { UsersModule } from './users/users.module'; // เพิ่มเพื่อให้ระบบ User ทำงาน
import { AuthModule } from './auth/auth.module';   // เพิ่มเพื่อให้ระบบ Auth ทำงาน

@Module({
  imports: [
    // 1. ตั้งค่า ConfigModule เพื่ออ่านไฟล์ .env จาก Root Directory
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      validationSchema: Joi.object({
        JWT_SECRET: Joi.string().required(),
      }),
    }),

    // 2. ตั้งค่าการเชื่อมต่อ Database แบบ Async โดยดึงค่าจาก ConfigService
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_DATABASE'),
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: true, // ช่วยสร้าง Table ในฐานข้อมูลให้อัตโนมัติ (เหมาะสำหรับ Dev)
      }),
    }),

    // 3. รวบรวม Module ทั้งหมดของโปรเจกต์
    UsersModule,
    AuthModule,
    BookCategoryModule,
    BookModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
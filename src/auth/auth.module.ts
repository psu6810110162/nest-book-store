import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from '../users/users.module'; // Import UsersModule
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtStrategy } from './jwt.strategy';
import { RolesGuard } from './roles.guard';

@Module({
  imports: [
    UsersModule,
    PassportModule,
    // ตั้งค่า JWT แบบ Async เพื่อรออ่านค่าจาก .env
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => {
        const jwtSecret = configService.get<string>('JWT_SECRET') ?? process.env.JWT_SECRET;
        if (!jwtSecret) {
          throw new Error('JWT_SECRET is not defined in environment variables. Create a .env with JWT_SECRET or set the env var.');
        }
        return {
          secret: jwtSecret,
          signOptions: { expiresIn: '1d' }, // Token หมดอายุใน 1 วัน
        };
      },
      inject: [ConfigService],
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy, RolesGuard], // อย่าลืมใส่ JwtStrategy ที่เราจะสร้าง
  exports: [AuthService],
})
export class AuthModule {}
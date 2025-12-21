import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(configService: ConfigService) {
    // ConfigModule validation ensures JWT_SECRET is defined, use non-null assertion
    const jwtSecret = configService.get<string>('JWT_SECRET')!;

    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: jwtSecret,
    });
  }

  // 3. หลังจาก Token ถูกตรวจสอบว่าถูกต้อง ข้อมูลใน Payload จะถูกส่งมาที่นี่
  async validate(payload: any) {
    // ส่งข้อมูล User กลับไปเพื่อให้ NestJS นำไปใส่ใน request (req.user)
    return { userId: payload.sub, email: payload.username ?? payload.email, role: payload.role };
  }
}
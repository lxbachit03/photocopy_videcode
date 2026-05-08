import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import * as bcrypt from 'bcrypt';
import { Model } from 'mongoose';
import type ms from 'ms';
import { User } from '../users/user.schema';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SALT_ROUNDS = 10;

type LoginResult =
  | false
  | {
      accessToken: string;
      refreshToken: string;
    };

type JwtPayload = {
  sub: string;
  email: string;
};

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<User>,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async register(registerDto: RegisterDto | undefined): Promise<boolean> {
    const email = this.normalizeEmail(registerDto?.email);

    if (!email || !EMAIL_PATTERN.test(email)) {
      return false;
    }

    const password = registerDto?.password;

    if (typeof password !== 'string' || password.length === 0) {
      return false;
    }

    try {
      const existingUser = await this.userModel.findOne({ email }).exec();
      if (existingUser) {
        return false;
      }

      const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
      await this.userModel.create({ email, passwordHash });
      return true;
    } catch {
      return false;
    }
  }

  async login(loginDto: LoginDto | undefined): Promise<LoginResult> {
    const email = this.normalizeEmail(loginDto?.email);

    if (!email || !EMAIL_PATTERN.test(email)) {
      return false;
    }

    const password = loginDto?.password;

    if (typeof password !== 'string' || password.length === 0) {
      return false;
    }

    try {
      const user = await this.userModel.findOne({ email }).exec();
      if (!user) {
        return false;
      }

      const passwordMatches = await bcrypt.compare(
        password,
        user.passwordHash,
      );
      if (!passwordMatches) {
        return false;
      }

      const payload: JwtPayload = {
        sub: (user as { _id: { toString(): string } })._id.toString(),
        email,
      };

      const [accessToken, refreshToken] = await Promise.all([
        this.jwtService.signAsync(payload),
        this.jwtService.signAsync(payload, {
          secret: this.configService.getOrThrow<string>('JWT_REFRESH_SECRET'),
          expiresIn: this.configService.get<string>(
            'JWT_REFRESH_EXPIRES_IN',
            '7d',
          ) as ms.StringValue,
        }),
      ]);

      return {
        accessToken,
        refreshToken,
      };
    } catch {
      return false;
    }
  }

  private normalizeEmail(email: unknown): string | null {
    if (typeof email !== 'string') {
      return null;
    }

    return email.trim().toLowerCase();
  }
}

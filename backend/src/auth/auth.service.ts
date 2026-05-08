import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import * as bcrypt from 'bcrypt';
import { Model } from 'mongoose';
import { User } from '../users/user.schema';
import { RegisterDto } from './dto/register.dto';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SALT_ROUNDS = 10;

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<User>,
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

  private normalizeEmail(email: unknown): string | null {
    if (typeof email !== 'string') {
      return null;
    }

    return email.trim().toLowerCase();
  }
}

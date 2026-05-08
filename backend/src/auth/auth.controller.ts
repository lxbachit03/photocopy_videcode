import { Body, Controller, HttpCode, Post, Req, Res } from '@nestjs/common';
import type { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

type LoginResponse =
  | false
  | {
      accessToken: string;
    };

const REFRESH_TOKEN_COOKIE_NAME = 'refreshToken';

const refreshTokenCookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
  path: '/',
} as const;

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @HttpCode(200)
  register(@Body() registerDto: RegisterDto): Promise<boolean> {
    return this.authService.register(registerDto);
  }

  @Post('login')
  @HttpCode(200)
  async login(
    @Body() loginDto: LoginDto,
    @Res({ passthrough: true }) response: Response,
  ): Promise<LoginResponse> {
    const loginResult = await this.authService.login(loginDto);

    if (!loginResult) {
      return false;
    }

    response.cookie('refreshToken', loginResult.refreshToken, {
      ...refreshTokenCookieOptions,
    });

    return {
      accessToken: loginResult.accessToken,
    };
  }

  @Post('refresh')
  @HttpCode(200)
  async refresh(
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ): Promise<LoginResponse> {
    const refreshToken = getCookieValue(
      request.headers.cookie,
      REFRESH_TOKEN_COOKIE_NAME,
    );
    const refreshResult = await this.authService.refresh(refreshToken);

    if (!refreshResult) {
      response.clearCookie(REFRESH_TOKEN_COOKIE_NAME, {
        ...refreshTokenCookieOptions,
      });
      return false;
    }

    response.cookie(REFRESH_TOKEN_COOKIE_NAME, refreshResult.refreshToken, {
      ...refreshTokenCookieOptions,
    });

    return {
      accessToken: refreshResult.accessToken,
    };
  }

  @Post('logout')
  @HttpCode(200)
  logout(@Res({ passthrough: true }) response: Response): boolean {
    response.clearCookie(REFRESH_TOKEN_COOKIE_NAME, {
      ...refreshTokenCookieOptions,
    });

    return true;
  }
}

function getCookieValue(cookieHeader: string | undefined, name: string): string | null {
  if (!cookieHeader) {
    return null;
  }

  for (const cookie of cookieHeader.split(';')) {
    const [cookieName, ...cookieValueParts] = cookie.trim().split('=');

    if (cookieName !== name) {
      continue;
    }

    try {
      return decodeURIComponent(cookieValueParts.join('='));
    } catch {
      return cookieValueParts.join('=');
    }
  }

  return null;
}

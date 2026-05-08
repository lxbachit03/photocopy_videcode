import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { getModelToken } from '@nestjs/mongoose';
import { Test, TestingModule } from '@nestjs/testing';
import * as bcrypt from 'bcrypt';
import { User } from '../users/user.schema';
import { AuthService } from './auth.service';

type UserModelMock = {
  create: jest.Mock;
  findOne: jest.Mock;
};

describe('AuthService', () => {
  let authService: AuthService;
  let userModel: UserModelMock;
  let jwtService: { signAsync: jest.Mock; verifyAsync: jest.Mock };
  let configService: { get: jest.Mock; getOrThrow: jest.Mock };

  beforeEach(async () => {
    userModel = {
      create: jest.fn(),
      findOne: jest.fn().mockReturnValue({
        exec: jest.fn().mockResolvedValue(null),
      }),
    };
    jwtService = {
      signAsync: jest.fn(),
      verifyAsync: jest.fn(),
    };
    configService = {
      get: jest.fn().mockReturnValue('7d'),
      getOrThrow: jest.fn().mockReturnValue('refresh-secret'),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: getModelToken(User.name),
          useValue: userModel,
        },
        {
          provide: JwtService,
          useValue: jwtService,
        },
        {
          provide: ConfigService,
          useValue: configService,
        },
      ],
    }).compile();

    authService = module.get<AuthService>(AuthService);
  });

  it('hashes the password and stores the normalized email', async () => {
    userModel.create.mockResolvedValue({});

    await expect(
      authService.register({
        email: ' Test@Example.COM ',
        password: 'secret-password',
      }),
    ).resolves.toBe(true);

    expect(userModel.create).toHaveBeenCalledTimes(1);

    const createdUser = userModel.create.mock.calls[0][0] as {
      email: string;
      passwordHash: string;
    };

    expect(createdUser.email).toBe('test@example.com');
    expect(createdUser.passwordHash).not.toBe('secret-password');
    await expect(
      bcrypt.compare('secret-password', createdUser.passwordHash),
    ).resolves.toBe(true);
  });

  it('returns false for duplicate email', async () => {
    userModel.findOne.mockReturnValue({
      exec: jest.fn().mockResolvedValue({ email: 'test@example.com' }),
    });

    await expect(
      authService.register({
        email: 'test@example.com',
        password: 'secret-password',
      }),
    ).resolves.toBe(false);
    expect(userModel.create).not.toHaveBeenCalled();
  });

  it('returns false for invalid email', async () => {
    await expect(
      authService.register({
        email: 'not-an-email',
        password: 'secret-password',
      }),
    ).resolves.toBe(false);
    expect(userModel.create).not.toHaveBeenCalled();
  });

  it('returns false for missing or empty password', async () => {
    await expect(
      authService.register({
        email: 'test@example.com',
        password: '',
      }),
    ).resolves.toBe(false);
    await expect(
      authService.register({
        email: 'test@example.com',
      } as { email: string; password: string }),
    ).resolves.toBe(false);
    expect(userModel.create).not.toHaveBeenCalled();
  });

  it('returns false when saving fails', async () => {
    userModel.create.mockRejectedValue(new Error('save failed'));

    await expect(
      authService.register({
        email: 'test@example.com',
        password: 'secret-password',
      }),
    ).resolves.toBe(false);
  });

  it('returns access and refresh tokens for valid login credentials', async () => {
    const passwordHash = await bcrypt.hash('secret-password', 10);

    userModel.findOne.mockReturnValue({
      exec: jest.fn().mockResolvedValue({
        _id: {
          toString: () => 'user-123',
        },
        email: 'test@example.com',
        passwordHash,
      }),
    });
    jwtService.signAsync
      .mockResolvedValueOnce('access-token')
      .mockResolvedValueOnce('refresh-token');

    await expect(
      authService.login({
        email: ' Test@Example.COM ',
        password: 'secret-password',
      }),
    ).resolves.toEqual({
      accessToken: 'access-token',
      refreshToken: 'refresh-token',
    });

    expect(userModel.findOne).toHaveBeenCalledWith({
      email: 'test@example.com',
    });
    expect(jwtService.signAsync).toHaveBeenNthCalledWith(1, {
      sub: 'user-123',
      email: 'test@example.com',
    });
    expect(jwtService.signAsync).toHaveBeenNthCalledWith(
      2,
      {
        sub: 'user-123',
        email: 'test@example.com',
      },
      {
        secret: 'refresh-secret',
        expiresIn: '7d',
      },
    );
  });

  it('returns false for invalid login input', async () => {
    await expect(
      authService.login({
        email: 'not-an-email',
        password: 'secret-password',
      }),
    ).resolves.toBe(false);
    await expect(
      authService.login({
        email: 'test@example.com',
        password: '',
      }),
    ).resolves.toBe(false);
    await expect(
      authService.login({
        email: 'test@example.com',
      } as { email: string; password: string }),
    ).resolves.toBe(false);

    expect(jwtService.signAsync).not.toHaveBeenCalled();
  });

  it('returns false for unknown login email', async () => {
    await expect(
      authService.login({
        email: 'missing@example.com',
        password: 'secret-password',
      }),
    ).resolves.toBe(false);

    expect(jwtService.signAsync).not.toHaveBeenCalled();
  });

  it('returns false for incorrect login password', async () => {
    const passwordHash = await bcrypt.hash('secret-password', 10);

    userModel.findOne.mockReturnValue({
      exec: jest.fn().mockResolvedValue({
        _id: {
          toString: () => 'user-123',
        },
        email: 'test@example.com',
        passwordHash,
      }),
    });

    await expect(
      authService.login({
        email: 'test@example.com',
        password: 'wrong-password',
      }),
    ).resolves.toBe(false);

    expect(jwtService.signAsync).not.toHaveBeenCalled();
  });

  it('returns false when login token signing fails', async () => {
    const passwordHash = await bcrypt.hash('secret-password', 10);

    userModel.findOne.mockReturnValue({
      exec: jest.fn().mockResolvedValue({
        _id: {
          toString: () => 'user-123',
        },
        email: 'test@example.com',
        passwordHash,
      }),
    });
    jwtService.signAsync.mockRejectedValue(new Error('sign failed'));

    await expect(
      authService.login({
        email: 'test@example.com',
        password: 'secret-password',
      }),
    ).resolves.toBe(false);
  });

  it('returns access and rotated refresh tokens for a valid refresh token', async () => {
    jwtService.verifyAsync.mockResolvedValue({
      sub: 'user-123',
      email: 'Test@Example.COM',
    });
    userModel.findOne.mockReturnValue({
      exec: jest.fn().mockResolvedValue({
        _id: {
          toString: () => 'user-123',
        },
        email: 'test@example.com',
        passwordHash: 'hash',
      }),
    });
    jwtService.signAsync
      .mockResolvedValueOnce('new-access-token')
      .mockResolvedValueOnce('new-refresh-token');

    await expect(authService.refresh('valid-refresh-token')).resolves.toEqual({
      accessToken: 'new-access-token',
      refreshToken: 'new-refresh-token',
    });

    expect(jwtService.verifyAsync).toHaveBeenCalledWith(
      'valid-refresh-token',
      {
        secret: 'refresh-secret',
      },
    );
    expect(userModel.findOne).toHaveBeenCalledWith({
      _id: 'user-123',
      email: 'test@example.com',
    });
    expect(jwtService.signAsync).toHaveBeenNthCalledWith(1, {
      sub: 'user-123',
      email: 'test@example.com',
    });
    expect(jwtService.signAsync).toHaveBeenNthCalledWith(
      2,
      {
        sub: 'user-123',
        email: 'test@example.com',
      },
      {
        secret: 'refresh-secret',
        expiresIn: '7d',
      },
    );
  });

  it('returns false for missing refresh token', async () => {
    await expect(authService.refresh(null)).resolves.toBe(false);

    expect(jwtService.verifyAsync).not.toHaveBeenCalled();
  });

  it('returns false for invalid refresh token', async () => {
    jwtService.verifyAsync.mockRejectedValue(new Error('invalid token'));

    await expect(authService.refresh('bad-refresh-token')).resolves.toBe(false);

    expect(jwtService.signAsync).not.toHaveBeenCalled();
  });

  it('returns false for refresh token with invalid payload', async () => {
    jwtService.verifyAsync.mockResolvedValue({
      sub: 'user-123',
    });

    await expect(authService.refresh('bad-payload-token')).resolves.toBe(false);

    expect(userModel.findOne).not.toHaveBeenCalled();
    expect(jwtService.signAsync).not.toHaveBeenCalled();
  });

  it('returns false when refresh token user no longer exists', async () => {
    jwtService.verifyAsync.mockResolvedValue({
      sub: 'missing-user-id',
      email: 'missing@example.com',
    });

    await expect(authService.refresh('orphan-refresh-token')).resolves.toBe(
      false,
    );

    expect(userModel.findOne).toHaveBeenCalledWith({
      _id: 'missing-user-id',
      email: 'missing@example.com',
    });
    expect(jwtService.signAsync).not.toHaveBeenCalled();
  });
});

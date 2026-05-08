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

  beforeEach(async () => {
    userModel = {
      create: jest.fn(),
      findOne: jest.fn().mockReturnValue({
        exec: jest.fn().mockResolvedValue(null),
      }),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: getModelToken(User.name),
          useValue: userModel,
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
});

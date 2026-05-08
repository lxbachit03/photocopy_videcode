import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { getModelToken } from '@nestjs/mongoose';
import * as bcrypt from 'bcrypt';
import { Model } from 'mongoose';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import { User } from './../src/users/user.schema';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;
  let userModel: Model<User>;

  beforeAll(async () => {
    process.env.JWT_REFRESH_SECRET = 'photocopy_test_refresh_secret';
    process.env.JWT_REFRESH_EXPIRES_IN = '7d';

    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
    userModel = app.get<Model<User>>(getModelToken(User.name));
  });

  beforeEach(async () => {
    await userModel.deleteMany({ email: /@example\.test$/ }).exec();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });

  it('/auth/register (POST) returns true and stores a hashed password', async () => {
    await request(app.getHttpServer())
      .post('/auth/register')
      .send({
        email: ' NewUser@Example.TEST ',
        password: 'plain-password',
      })
      .expect(200)
      .expect(({ text }) => {
        expect(text).toBe('true');
      });

    const user = await userModel.findOne({ email: 'newuser@example.test' });

    expect(user).toBeTruthy();
    expect(user?.passwordHash).not.toBe('plain-password');
    await expect(
      bcrypt.compare('plain-password', user?.passwordHash ?? ''),
    ).resolves.toBe(true);
  });

  it('/auth/register (POST) returns false for duplicate email', async () => {
    const payload = {
      email: 'duplicate@example.test',
      password: 'plain-password',
    };

    await request(app.getHttpServer())
      .post('/auth/register')
      .send(payload)
      .expect(200)
      .expect(({ text }) => {
        expect(text).toBe('true');
      });

    await request(app.getHttpServer())
      .post('/auth/register')
      .send(payload)
      .expect(200)
      .expect(({ text }) => {
        expect(text).toBe('false');
      });
  });

  it('/auth/register (POST) returns false for invalid input', async () => {
    await request(app.getHttpServer())
      .post('/auth/register')
      .send({ email: 'bad-email', password: 'plain-password' })
      .expect(200)
      .expect(({ text }) => {
        expect(text).toBe('false');
      });

    await request(app.getHttpServer())
      .post('/auth/register')
      .send({ email: 'missing-password@example.test' })
      .expect(200)
      .expect(({ text }) => {
        expect(text).toBe('false');
      });
  });

  it('/auth/login (POST) returns an access token and sets the refresh cookie', async () => {
    await request(app.getHttpServer())
      .post('/auth/register')
      .send({
        email: ' LoginUser@Example.TEST ',
        password: 'plain-password',
      })
      .expect(200);

    await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        email: ' loginuser@example.test ',
        password: 'plain-password',
      })
      .expect(200)
      .expect(({ body, headers }) => {
        expect(body).toEqual({
          accessToken: expect.any(String),
        });

        const cookies = headers['set-cookie'];
        expect(Array.isArray(cookies)).toBe(true);

        const refreshCookie = (cookies as unknown as string[]).find((cookie) =>
          cookie.startsWith('refreshToken='),
        );

        expect(refreshCookie).toBeDefined();
        expect(refreshCookie).toContain('HttpOnly');
        expect(refreshCookie).toContain('SameSite=Lax');
        expect(refreshCookie).toContain('Path=/');
      });
  });

  it('/auth/refresh (POST) returns an access token and rotates the refresh cookie', async () => {
    await request(app.getHttpServer())
      .post('/auth/register')
      .send({
        email: ' RefreshUser@Example.TEST ',
        password: 'plain-password',
      })
      .expect(200);

    const loginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        email: 'refreshuser@example.test',
        password: 'plain-password',
      })
      .expect(200);

    const cookies = loginResponse.headers['set-cookie'];
    expect(Array.isArray(cookies)).toBe(true);

    const refreshCookie = (cookies as unknown as string[]).find((cookie) =>
      cookie.startsWith('refreshToken='),
    );
    expect(refreshCookie).toBeDefined();

    await request(app.getHttpServer())
      .post('/auth/refresh')
      .set('Cookie', refreshCookie ?? '')
      .expect(200)
      .expect(({ body, headers }) => {
        expect(body).toEqual({
          accessToken: expect.any(String),
        });

        const rotatedCookies = headers['set-cookie'];
        expect(Array.isArray(rotatedCookies)).toBe(true);

        const rotatedRefreshCookie = (
          rotatedCookies as unknown as string[]
        ).find((cookie) => cookie.startsWith('refreshToken='));

        expect(rotatedRefreshCookie).toBeDefined();
        expect(rotatedRefreshCookie).toContain('HttpOnly');
        expect(rotatedRefreshCookie).toContain('SameSite=Lax');
        expect(rotatedRefreshCookie).toContain('Path=/');
      });
  });

  it('/auth/refresh (POST) returns false without a refresh cookie', async () => {
    await request(app.getHttpServer())
      .post('/auth/refresh')
      .expect(200)
      .expect(({ text, headers }) => {
        expect(text).toBe('false');

        const cookies = headers['set-cookie'];
        expect(Array.isArray(cookies)).toBe(true);

        const clearedRefreshCookie = (cookies as unknown as string[]).find(
          (cookie) => cookie.startsWith('refreshToken='),
        );

        expect(clearedRefreshCookie).toContain('Expires=Thu, 01 Jan 1970');
        expect(clearedRefreshCookie).toContain('Path=/');
      });
  });

  it('/auth/refresh (POST) returns false and clears an invalid refresh cookie', async () => {
    await request(app.getHttpServer())
      .post('/auth/refresh')
      .set('Cookie', 'refreshToken=invalid-refresh-token')
      .expect(200)
      .expect(({ text, headers }) => {
        expect(text).toBe('false');

        const cookies = headers['set-cookie'];
        expect(Array.isArray(cookies)).toBe(true);

        const clearedRefreshCookie = (cookies as unknown as string[]).find(
          (cookie) => cookie.startsWith('refreshToken='),
        );

        expect(clearedRefreshCookie).toContain('Expires=Thu, 01 Jan 1970');
        expect(clearedRefreshCookie).toContain('Path=/');
      });
  });

  it('/auth/logout (POST) returns true and clears the refresh cookie', async () => {
    await request(app.getHttpServer())
      .post('/auth/logout')
      .set('Cookie', 'refreshToken=valid-looking-refresh-token')
      .expect(200)
      .expect(({ text, headers }) => {
        expect(text).toBe('true');

        const cookies = headers['set-cookie'];
        expect(Array.isArray(cookies)).toBe(true);

        const clearedRefreshCookie = (cookies as unknown as string[]).find(
          (cookie) => cookie.startsWith('refreshToken='),
        );

        expect(clearedRefreshCookie).toContain('Expires=Thu, 01 Jan 1970');
        expect(clearedRefreshCookie).toContain('Path=/');
      });
  });

  it('/auth/logout (POST) returns true without a refresh cookie', async () => {
    await request(app.getHttpServer())
      .post('/auth/logout')
      .expect(200)
      .expect(({ text, headers }) => {
        expect(text).toBe('true');

        const cookies = headers['set-cookie'];
        expect(Array.isArray(cookies)).toBe(true);

        const clearedRefreshCookie = (cookies as unknown as string[]).find(
          (cookie) => cookie.startsWith('refreshToken='),
        );

        expect(clearedRefreshCookie).toContain('Expires=Thu, 01 Jan 1970');
        expect(clearedRefreshCookie).toContain('Path=/');
      });
  });

  it('/auth/login (POST) returns false for invalid credentials', async () => {
    await request(app.getHttpServer())
      .post('/auth/register')
      .send({
        email: ' FailedLogin@Example.TEST ',
        password: 'plain-password',
      })
      .expect(200);

    await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        email: 'failedlogin@example.test',
        password: 'wrong-password',
      })
      .expect(200)
      .expect(({ text, headers }) => {
        expect(text).toBe('false');
        expect(headers['set-cookie']).toBeUndefined();
      });
  });

  afterAll(async () => {
    await app.close();
  });
});

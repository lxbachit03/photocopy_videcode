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

  afterAll(async () => {
    await app.close();
  });
});

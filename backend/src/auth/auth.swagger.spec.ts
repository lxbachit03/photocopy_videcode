import { Test, TestingModule } from '@nestjs/testing';
import { SwaggerModule } from '@nestjs/swagger';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

describe('AuthController Swagger', () => {
  it('documents the register request body example fields', async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: {
            login: jest.fn(),
            refresh: jest.fn(),
            register: jest.fn(),
          },
        },
      ],
    }).compile();
    const app = module.createNestApplication();
    await app.init();

    const document = SwaggerModule.createDocument(app, {});
    const schema =
      document.paths['/auth/register']?.post?.requestBody?.content[
        'application/json'
      ].schema;

    expect(schema).toEqual({
      $ref: '#/components/schemas/RegisterDto',
    });
    expect(document.components?.schemas?.RegisterDto).toMatchObject({
      required: ['email', 'password'],
      properties: {
        email: {
          example: 'customer@example.com',
        },
        password: {
          example: 'strong-password',
        },
      },
    });

    await app.close();
  });

  it('documents the login request body example fields', async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: {
            login: jest.fn(),
            refresh: jest.fn(),
            register: jest.fn(),
          },
        },
      ],
    }).compile();
    const app = module.createNestApplication();
    await app.init();

    const document = SwaggerModule.createDocument(app, {});
    const schema =
      document.paths['/auth/login']?.post?.requestBody?.content[
        'application/json'
      ].schema;

    expect(schema).toEqual({
      $ref: '#/components/schemas/LoginDto',
    });
    expect(document.components?.schemas?.LoginDto).toMatchObject({
      required: ['email', 'password'],
      properties: {
        email: {
          example: 'customer@example.com',
        },
        password: {
          example: 'strong-password',
        },
      },
    });

    await app.close();
  });

  it('documents the refresh endpoint without a request body', async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: {
            login: jest.fn(),
            refresh: jest.fn(),
            register: jest.fn(),
          },
        },
      ],
    }).compile();
    const app = module.createNestApplication();
    await app.init();

    const document = SwaggerModule.createDocument(app, {});
    const operation = document.paths['/auth/refresh']?.post;

    expect(operation).toBeDefined();
    expect(operation?.requestBody).toBeUndefined();

    await app.close();
  });

  it('documents the logout endpoint without a request body', async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: {
            login: jest.fn(),
            refresh: jest.fn(),
            register: jest.fn(),
          },
        },
      ],
    }).compile();
    const app = module.createNestApplication();
    await app.init();

    const document = SwaggerModule.createDocument(app, {});
    const operation = document.paths['/auth/logout']?.post;

    expect(operation).toBeDefined();
    expect(operation?.requestBody).toBeUndefined();

    await app.close();
  });
});

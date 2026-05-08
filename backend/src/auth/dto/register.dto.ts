import { ApiProperty } from '@nestjs/swagger';

export class RegisterDto {
  @ApiProperty({
    example: 'customer@example.com',
  })
  email: string;

  @ApiProperty({
    example: 'strong-password',
  })
  password: string;
}

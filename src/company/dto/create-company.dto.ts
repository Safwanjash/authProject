/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsEmail,
  MaxLength,
} from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateCompanyDto {
  @IsString()
  @IsNotEmpty({ message: 'Company name is required' })
  @MaxLength(255)
  @Transform(({ value }) => value?.trim())
  'name': string;

  @IsOptional()
  @IsString()
  @Transform(({ value }) => value?.trim())
  'description'?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  @Transform(({ value }) => value?.trim())
  'address'?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  'phone'?: string;

  @IsOptional()
  @IsEmail({}, { message: 'Please provide a valid email address' })
  @Transform(({ value }) => value?.trim().toLowerCase())
  'email'?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  'website'?: string;
}

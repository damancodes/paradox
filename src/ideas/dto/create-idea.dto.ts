import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsArray, ArrayNotEmpty, MaxLength } from 'class-validator';

export class CreateIdeaDto {
  @ApiProperty({
    example: 'Idea title',
    maxLength: 255,
  })
  @IsString()
  @MaxLength(255)
  title: string;

  @ApiProperty({
    example: 'An application that helps build bla bla bla',
  })
  @IsString()
  description: string;

  @ApiProperty({
    example: ['blockchain', 'productivity', 'startup'],
    isArray: true,
    type: String,
  })
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  tags: string[];
}

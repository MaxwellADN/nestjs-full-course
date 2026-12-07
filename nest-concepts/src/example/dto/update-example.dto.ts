import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class UpdateExampleDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty({ message: 'Name cannot be empty' })
  name?: string;
}

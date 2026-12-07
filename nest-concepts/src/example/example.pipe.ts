import { ArgumentMetadata, Injectable, PipeTransform, BadRequestException } from '@nestjs/common';

@Injectable()
export class ExamplePipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata) {
    if (value === undefined) {
      return value;
    }
    if (typeof value !== 'string' || value.trim() === '') {
      throw new BadRequestException('Name must be a non-empty string');
    }
    return value.trim();
  }
}

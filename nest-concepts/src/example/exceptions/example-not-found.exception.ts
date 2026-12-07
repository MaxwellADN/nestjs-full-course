import { HttpException, HttpStatus } from '@nestjs/common';

export class ExampleNotFoundException extends HttpException {
  constructor() {
    super('This example does not exist', HttpStatus.NOT_FOUND);
  }
}

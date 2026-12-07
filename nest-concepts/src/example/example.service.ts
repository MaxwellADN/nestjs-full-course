import { Injectable } from '@nestjs/common';

@Injectable()
export class ExampleService {
  getMessage(): string {
    return 'Hello from ExampleService!';
  }
}

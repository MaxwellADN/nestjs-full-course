import { Injectable, NotFoundException } from '@nestjs/common';
import { ExampleNotFoundException } from './exceptions/example-not-found.exception.js';

@Injectable()
export class ExampleService {
  private readonly examples = [
    { id: 1, name: 'First example' },
    { id: 2, name: 'Second example' },
  ];

  getMessage(): string {
    return 'Hello from ExampleService!';
  }

  findOne(id: number) {
    const example = this.examples.find((e) => e.id === id);
    if (!example) {
      throw new ExampleNotFoundException();
    }
    return example;
  }
}

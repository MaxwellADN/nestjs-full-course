import { Injectable, NotFoundException } from '@nestjs/common';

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
      throw new NotFoundException('Element not found');
    }
    return example;
  }
}

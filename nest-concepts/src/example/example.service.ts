import { Injectable } from '@nestjs/common';
import { ExampleNotFoundException } from './exceptions/example-not-found.exception.js';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Example } from './schemas/example.schema.js';

@Injectable()
export class ExampleService {
  constructor(@InjectModel(Example.name) private exampleModel: Model<Example>) {}

  async create(data: Partial<Example>): Promise<Example> {
    const created = new this.exampleModel(data);
    return created.save();
  }

  async findAll(): Promise<Example[]> {
    return this.exampleModel.find().exec();
  }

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

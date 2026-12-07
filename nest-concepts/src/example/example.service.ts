import { Injectable, NotFoundException } from '@nestjs/common';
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

  async findOne(id: string): Promise<Example> {
    const example = await this.exampleModel.findById(id).exec();
    if (!example) {
      throw new NotFoundException(`Example ${id} not found`);
    }
    return example;
  }

  async update(id: string, data: Partial<Example>): Promise<Example> {
    const updated = await this.exampleModel.findByIdAndUpdate(id, data, { new: true }).exec();
    if (!updated) {
      throw new NotFoundException(`Example ${id} not found`);
    }
    return updated;
  }

  async remove(id: string): Promise<Example> {
    const deleted = await this.exampleModel.findByIdAndDelete(id).exec();
    if (!deleted) {
      throw new NotFoundException(`Example ${id} not found`);
    }
    return deleted;
  }
}

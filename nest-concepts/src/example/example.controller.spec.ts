import { Test, TestingModule } from '@nestjs/testing';
import { ExampleController } from './example.controller.js';
import { getModelToken } from '@nestjs/mongoose';
import { ExampleService } from './example.service.js';
import { Example } from './schemas/example.schema.js';

describe('ExampleController', () => {
  let controller: ExampleController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ExampleController],
      providers: [ExampleService, { provide: getModelToken(Example.name), useValue: {} }],
    }).compile();

    controller = module.get<ExampleController>(ExampleController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

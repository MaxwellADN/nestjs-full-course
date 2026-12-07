import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { ExampleService } from './example.service.js';
import { Example } from './schemas/example.schema.js';

describe('ExampleService', () => {
  let service: ExampleService;
  const mockExampleModel = {
    find: vi.fn().mockReturnValue({ exec: vi.fn().mockResolvedValue([{ name: 'Nest' }]) }),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ExampleService, { provide: getModelToken(Example.name), useValue: mockExampleModel }],
    }).compile();

    service = module.get<ExampleService>(ExampleService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('findAll() should return the documents from the mocked model', async () => {
    expect(await service.findAll()).toEqual([{ name: 'Nest' }]);
    expect(mockExampleModel.find).toHaveBeenCalled();
  });
});

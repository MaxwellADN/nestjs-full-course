import { Controller, Get, Param } from '@nestjs/common';
import { ExampleService } from './example.service.js';

@Controller('example')
export class ExampleController {
  constructor(private readonly exampleService: ExampleService) {}

  @Get()
  getHello(): string {
    return this.exampleService.getMessage();
  }

  @Get('hello')
  sayHello(): string {
    return 'Hello Nest!';
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return `Example #${id}`;
  }
}

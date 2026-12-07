import { Controller, Get, Param, Query, Post, Body } from '@nestjs/common';
import { ExampleService } from './example.service.js';

@Controller('example')
export class ExampleController {
  constructor(private readonly exampleService: ExampleService) {}

  @Get()
  getHello(@Query('name') name?: string): string {
    return name ? `Hello ${name}!` : this.exampleService.getMessage();
  }

  @Get('hello')
  sayHello(): string {
    return 'Hello Nest!';
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return `Example #${id}`;
  }

  @Post()
  create(@Body() body: any) {
    return body;
  }
}

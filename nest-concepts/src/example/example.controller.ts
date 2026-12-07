import { Controller, Get, Param, Query, Post, Body, HttpCode } from '@nestjs/common';
import { ExampleService } from './example.service.js';
import { CreateExampleDto } from './dto/create-example.dto.js';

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
    return this.exampleService.findOne(Number(id));
  }

  @Post()
  @HttpCode(201)
  create(@Body() createExampleDto: CreateExampleDto) {
    return createExampleDto;
  }
}

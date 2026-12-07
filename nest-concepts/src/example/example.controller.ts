import { Controller, Get, Param, Query, Post, Body, HttpCode, ParseIntPipe, UseGuards } from '@nestjs/common';
import { ExampleService } from './example.service.js';
import { CreateExampleDto } from './dto/create-example.dto.js';
import { ExampleGuard } from './example.guard.js';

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
  @UseGuards(ExampleGuard)
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.exampleService.findOne(id);
  }

  @Post()
  @HttpCode(201)
  create(@Body() createExampleDto: CreateExampleDto) {
    return this.exampleService.create(createExampleDto);
  }
}

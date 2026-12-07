import { Module } from '@nestjs/common';
import { ExampleController } from './example.controller.js';
import { ExampleService } from './example.service.js';
import { MongooseModule } from '@nestjs/mongoose';
import { Example, ExampleSchema } from './schemas/example.schema.js';

@Module({
  imports: [MongooseModule.forFeature([{ name: Example.name, schema: ExampleSchema }])],
  controllers: [ExampleController],
  providers: [ExampleService]
})
export class ExampleModule {}

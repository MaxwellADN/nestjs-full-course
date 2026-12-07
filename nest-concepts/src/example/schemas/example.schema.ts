import { Prop, Schema } from '@nestjs/mongoose';

@Schema()
export class Example {
  @Prop({ required: true })
  name: string;
}

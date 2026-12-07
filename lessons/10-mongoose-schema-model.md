# Video 10 – Creating a Mongoose Schema and Model

## Schema – `src/example/schemas/example.schema.ts`
```ts
@Schema()
export class Example {
  @Prop({ required: true })
  name: string;
}

export const ExampleSchema = SchemaFactory.createForClass(Example);
```

## Register the model – `example.module.ts`
```ts
imports: [MongooseModule.forFeature([{ name: Example.name, schema: ExampleSchema }])],
```

## Inject and use it – `example.service.ts`
```ts
constructor(@InjectModel(Example.name) private exampleModel: Model<Example>) {}

async create(data: Partial<Example>): Promise<Example> {
  const created = new this.exampleModel(data);
  return created.save();
}

async findAll(): Promise<Example[]> {
  return this.exampleModel.find().exec();
}
```
`POST /example` saves a document, `GET /example` lists them (tested in Postman).

## Tests
The specs provide a mock model with `{ provide: getModelToken(Example.name), useValue: {} }`.

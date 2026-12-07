# Video 6: DTOs + Validation (class-validator)

## 1. Install the validation packages

```bash
npm install class-validator class-transformer
```

## 2. Enable validation for the whole app (`src/main.ts`)

```ts
import { ValidationPipe } from '@nestjs/common';
// ...
app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
```

`whitelist: true` removes every property that is not declared in the DTO
(`forbidNonWhitelisted: true` would reject the request instead).

## 3. Create a DTO (`src/example/dto/create-example.dto.ts`)

```ts
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateExampleDto {
  @IsString()
  @IsNotEmpty({ message: 'Name is required' })
  name: string;
}
```

## 4. Use it in the controller

```ts
@Post()
@HttpCode(201)
create(@Body() createExampleDto: CreateExampleDto) {
  return createExampleDto;
}
```

Tests in Postman (`POST http://localhost:3000/example`, raw JSON body):

| Body | Result |
| --- | --- |
| `{ "name": "Nest", "level": "beginner" }` | `201`, body echoed |
| `{ "name": "" }` | `400`, `["Name is required"]` |
| `{ "name": "Nest", "level": "beginner", "isAdmin": true }` with `whitelist` | `201`, `{ "name": "Nest" }` |

# Video 4: Modules, Controllers and Services

Goal: understand the three building blocks of Nest.js by creating an `example` feature in `nest-concepts`.

## 1. The root module

`src/app.module.ts` holds the `@Module` decorator with its three main arrays: `imports`, `controllers` and `providers`.

## 2. Create a module

```bash
nest generate module example
```

Creates `src/example/example.module.ts`. The CLI also declares `ExampleModule` in the `imports` array of `AppModule`
(when you create a module by hand, add it there yourself).

## 3. Create a controller and a first route

```bash
nest generate controller example
```

```ts
import { Controller, Get } from '@nestjs/common';

@Controller('example')
export class ExampleController {
  @Get()
  getHello(): string {
    return 'Hello from ExampleController';
  }
}
```

Run `npm run start:dev` and send `GET http://localhost:3000/example` in Postman.

## 4. Create a service

```bash
nest generate service example
```

```ts
@Injectable()
export class ExampleService {
  getMessage(): string {
    return 'Hello from ExampleService!';
  }
}
```

## 5. Dependency injection

```ts
constructor(private readonly exampleService: ExampleService) {}

@Get()
getHello(): string {
  return this.exampleService.getMessage();
}
```

`GET /example` now answers `Hello from ExampleService!`.
The unit test of the controller registers `ExampleService` as a provider so that Nest can inject it (`npm test`).

# Video 7: Exception Filters & Error Handling

## 1. Built-in exceptions

`NotFoundException` (404), `BadRequestException` (400), `UnauthorizedException` (401), `ForbiddenException` (403)...
Throw them anywhere; Nest turns them into an HTTP response.

```ts
findOne(id: number) {
  const example = this.examples.find((e) => e.id === id);
  if (!example) {
    throw new NotFoundException('Element not found');
  }
  return example;
}
```

The controller just returns `this.exampleService.findOne(Number(id))`.

## 2. A custom exception (`src/example/exceptions/example-not-found.exception.ts`)

```ts
export class ExampleNotFoundException extends HttpException {
  constructor() {
    super('This example does not exist', HttpStatus.NOT_FOUND);
  }
}
```

## 3. A global exception filter (`src/common/filters/http-exception.filter.ts`)

Every `HttpException` is formatted the same way: `statusCode`, `message`, `timestamp` and `path`.
It is registered in `main.ts`:

```ts
app.useGlobalFilters(new HttpExceptionFilter());
```

`GET /example/99` now answers:

```json
{ "statusCode": 404, "message": "This example does not exist", "timestamp": "...", "path": "/example/99" }
```

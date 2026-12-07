# Video 8 – Middleware, Pipes, Guards and Interceptors

## Middleware
`src/common/middleware/logger.middleware.ts` logs `[METHOD] url` for every request.
It is applied in `AppModule.configure()` with `consumer.apply(LoggerMiddleware).forRoutes('*')`.

## Pipes
- Built-in: `@Param('id', ParseIntPipe)` turns `"1"` into `1`, and `/example/abc` returns
  `400 Validation failed (numeric string is expected)`.
- Custom: `nest generate pipe example` → `src/example/example.pipe.ts` with a `transform()` method.

## Guards
`nest generate guard example` → `src/example/example.guard.ts`.
`canActivate()` returns `true` only when the `x-api-key` header equals `secret-key`
(a demo value, not a real secret). `GET /example/:id` uses `@UseGuards(ExampleGuard)`:
- without the header → `403 Forbidden resource`
- with `x-api-key: secret-key` → `200` and the example object

## Interceptors
`nest generate interceptor example` → `src/example/example.interceptor.ts` wraps the handler
result as `{ data, durationMs }` using RxJS `map`.

## Try it
```bash
npm run start:dev
# In Postman: GET http://localhost:3000/example/1 with and without the x-api-key header
npm test
```

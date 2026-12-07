# Video 5: Routing, Request & Response

All routes live in `src/example/example.controller.ts` (prefix `/example`). Requests were sent with Postman.

| Decorator | Purpose | Example in the project |
| --- | --- | --- |
| `@Get()`, `@Post()`, `@Put()`, `@Delete()` | Map an HTTP method to a method | `@Get('hello')` -> `GET /example/hello` |
| `@Param('id')` | Read a route parameter | `GET /example/123` -> `id = "123"` |
| `@Query('name')` | Read a query parameter | `GET /example?name=test` -> `Hello test!` |
| `@Body()` | Read the JSON body | `POST /example` echoes the body |
| `@HttpCode(201)` | Set the status code | `POST /example` -> `201 Created` |

```ts
@Get(':id')
findOne(@Param('id') id: string) {
  return { id, name: `Example ${id}` }; // objects are serialized to JSON
}

@Post()
@HttpCode(201)
create(@Body() body: any) {
  return body;
}
```

Note: Nest already answers `201` for `POST` routes and `200` for the other methods. `@HttpCode()` makes the
status explicit or changes it (for example `@HttpCode(HttpStatus.NO_CONTENT)` on a delete route).

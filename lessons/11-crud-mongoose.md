# Video 11 – Complete CRUD with Mongoose

| Route | Controller | Service | Mongoose |
|---|---|---|---|
| `GET /example` | `findAll()` | `findAll()` | `find()` |
| `GET /example/:id` | `findOne()` | `findOne()` | `findById()` |
| `POST /example` | `create()` (CreateExampleDto) | `create()` | `new Model(data).save()` |
| `PUT /example/:id` | `update()` (UpdateExampleDto) | `update()` | `findByIdAndUpdate(id, data, { new: true })` |
| `DELETE /example/:id` | `remove()` | `remove()` | `findByIdAndDelete()` |

`findOne()`, `update()` and `remove()` throw `NotFoundException` when Mongoose returns `null`,
so the client gets a clear 404.

`UpdateExampleDto` makes `name` optional but refuses an empty string
(`400 Name cannot be empty`) thanks to the global `ValidationPipe`.

Test the whole flow in Postman: POST → GET by id → PUT → DELETE.

# Video 9 – Introduction to MongoDB + Mongoose

- **MongoDB** stores data as JSON-like documents (no fixed tables).
- **Mongoose** adds schemas, validation and simple queries on top of MongoDB.

## Local MongoDB
Install MongoDB Community Server from https://www.mongodb.com/try/download/community
and check it:
```bash
mongod --version
mongosh        # then: show dbs
```
MongoDB Compass (the official GUI) connects to `mongodb://localhost:27017/` by default.

MongoDB Atlas (cloud) also works: replace the URL below with your Atlas connection string.
Keep real connection strings out of git.

## Connect Nest to MongoDB
```bash
npm install @nestjs/mongoose mongoose
```
`src/app.module.ts`:
```ts
imports: [
  MongooseModule.forRoot('mongodb://localhost:27017/nest-concepts'),
  ExampleModule,
],
```

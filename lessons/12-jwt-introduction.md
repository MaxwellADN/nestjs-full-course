# Video 12 – Introduction to JWT Authentication

```bash
npm install @nestjs/jwt @nestjs/passport passport passport-jwt
npm install -D @types/passport-jwt
nest generate module auth
nest generate service auth
nest generate controller auth
```

## Secrets
The signing secret is **not** in the code. Copy `.env.example` to `.env` (git-ignored)
and put your own long random value in `JWT_SECRET`. `src/env.ts` loads `.env` with
`process.loadEnvFile()` before the app module is imported.

## JwtModule – `auth.module.ts`
```ts
JwtModule.register({
  secret: process.env.JWT_SECRET,
  signOptions: { expiresIn: '1h' },
}),
```

## Login
`AuthService.login()` signs `{ username, sub }` with `jwtService.sign()` (simulated user for now),
and `POST /auth/login` returns `{ access_token }`. Tested in Postman with `{ "username": "max" }`.

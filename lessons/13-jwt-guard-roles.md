# Video 13 – Protecting Routes with a JWT Guard

## JwtStrategy – `src/auth/jwt.strategy.ts`
Reads the token from `Authorization: Bearer <token>`, verifies it with `JWT_SECRET`
(from `.env`, never committed) and returns `{ userId, username, roles }` from `validate()`.

## JwtAuthGuard – `nest generate guard auth/jwt-auth --flat`
```ts
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
```
`auth.module.ts`: `providers: [AuthService, JwtStrategy]`, `exports: [JwtModule]`.

`GET /auth/profile` uses `@UseGuards(JwtAuthGuard)`: no token → 401, valid token → the user.

## Roles
- `roles.decorator.ts`: `export const Roles = (...roles: string[]) => SetMetadata(ROLES_KEY, roles);`
- `RolesGuard` (`nest generate guard auth/roles --flat`) reads the required roles with `Reflector`
  and checks `request.user.roles`.
- `GET /auth/admin`: `@UseGuards(JwtAuthGuard, RolesGuard)` + `@Roles('admin')`.

The simulated login gives `admin` the `admin` role and everybody else `user`.

| Token | `GET /auth/admin` |
|---|---|
| admin | 200 `{ "message": "Welcome, admin!" }` |
| user | 403 Forbidden |
| none | 401 Unauthorized |

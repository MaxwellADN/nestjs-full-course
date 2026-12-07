# Video 14 – Refresh Tokens

| | Access token | Refresh token |
|---|---|---|
| Lifetime | 15 minutes | 7 days |
| Secret | `JWT_SECRET` | `JWT_REFRESH_SECRET` |
| Used for | protected routes (`Authorization: Bearer …`) | `POST /auth/refresh` only |

Both secrets live in `.env` (git-ignored). `.env.example` only has placeholders.

## login()
```ts
const access_token = this.jwtService.sign(payload, { expiresIn: '15m' });
const refresh_token = this.jwtService.sign(payload, {
  secret: process.env.JWT_REFRESH_SECRET,
  expiresIn: '7d',
});
return { access_token, refresh_token };
```

## refresh()
Verifies the refresh token with `JWT_REFRESH_SECRET` and calls `login()` again, so the client
gets a new access token **and** a new refresh token (rotation). An invalid or expired refresh token
throws `UnauthorizedException` → `401 Invalid or expired refresh token` (instead of a 500).

## Flow tested in Postman
1. `POST /auth/login` → both tokens
2. `GET /auth/profile` with the access token → 200
3. an expired access token → 401
4. `POST /auth/refresh` with `{ "refresh_token": "…" }` → new tokens
5. `GET /auth/profile` with the new access token → 200

Going further: store a hashed refresh token in MongoDB to revoke it on logout.

// Load local environment variables (JWT secrets, ...) from .env when the file exists.
// .env is git-ignored: copy .env.example to .env and set your own values.
import { existsSync } from 'node:fs';

if (existsSync('.env')) {
  process.loadEnvFile('.env');
}

import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  login(user: { username: string }) {
    const roles = user.username === 'admin' ? ['admin'] : ['user'];
    const payload = { username: user.username, sub: 1, roles };
    return { access_token: this.jwtService.sign(payload) };
  }
}

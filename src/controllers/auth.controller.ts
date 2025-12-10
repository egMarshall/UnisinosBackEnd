import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from '../services/auth.service';
import { LoginDTO } from '../domain/dtos/login.dto';
import { TokenDTO } from '../domain/dtos/token.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Body() loginDto: LoginDTO): Promise<TokenDTO> {
    return this.authService.autenticar(loginDto);
  }

  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  async refreshToken(@Body('token') token: string): Promise<TokenDTO> {
    return this.authService.refreshToken(token);
  }
}
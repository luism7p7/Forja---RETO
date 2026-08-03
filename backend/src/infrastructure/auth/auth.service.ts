import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResult {
  accessToken: string;
}

/**
 * Autenticación de credencial única (usuario administrador definido por
 * variables de entorno), sin agregado de dominio User. Emite tokens JWT
 * firmados que protegen el resto de la API mediante JwtAuthGuard.
 */
@Injectable()
export class AuthService {
  constructor(
    private readonly configService: ConfigService,
    private readonly jwtService: JwtService,
  ) {}

  public async login(request: LoginRequest): Promise<LoginResult> {
    const adminUsername =
      this.configService.get<string>('auth.adminUsername') ?? '';
    const adminPasswordHash =
      this.configService.get<string>('auth.adminPasswordHash') ?? '';

    const isPasswordValid =
      adminPasswordHash.length > 0
        ? await bcrypt.compare(request.password, adminPasswordHash)
        : false;

    if (request.username !== adminUsername || !isPasswordValid) {
      throw new UnauthorizedException('Credenciales inválidas.');
    }

    const accessToken = await this.jwtService.signAsync({
      sub: request.username,
    });

    return { accessToken };
  }
}

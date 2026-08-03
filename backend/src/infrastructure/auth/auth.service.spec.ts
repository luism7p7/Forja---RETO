import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  const adminUsername = 'admin';
  const adminPassword = 'changeme';
  const adminPasswordHash = bcrypt.hashSync(adminPassword, 10);

  const buildConfigService = (passwordHash: string) => {
    const get = jest.fn((key: string) => {
      if (key === 'auth.adminUsername') return adminUsername;
      if (key === 'auth.adminPasswordHash') return passwordHash;
      return undefined;
    });

    return { get } as unknown as ConfigService;
  };

  const buildJwtService = () => {
    const signAsync = jest.fn().mockResolvedValue('signed-jwt-token');

    return { service: { signAsync } as unknown as JwtService, signAsync };
  };

  it('devuelve un access token cuando las credenciales son válidas', async () => {
    const configService = buildConfigService(adminPasswordHash);
    const { service: jwtService, signAsync } = buildJwtService();
    const authService = new AuthService(configService, jwtService);

    const result = await authService.login({
      username: adminUsername,
      password: adminPassword,
    });

    expect(result.accessToken).toBe('signed-jwt-token');
    expect(signAsync).toHaveBeenCalledWith({ sub: adminUsername });
  });

  it('rechaza un usuario incorrecto', async () => {
    const authService = new AuthService(
      buildConfigService(adminPasswordHash),
      buildJwtService().service,
    );

    await expect(
      authService.login({ username: 'otro', password: adminPassword }),
    ).rejects.toThrow('Credenciales inválidas.');
  });

  it('rechaza una contraseña incorrecta', async () => {
    const authService = new AuthService(
      buildConfigService(adminPasswordHash),
      buildJwtService().service,
    );

    await expect(
      authService.login({ username: adminUsername, password: 'incorrecta' }),
    ).rejects.toThrow('Credenciales inválidas.');
  });

  it('rechaza el login si no hay hash de contraseña configurado', async () => {
    const authService = new AuthService(
      buildConfigService(''),
      buildJwtService().service,
    );

    await expect(
      authService.login({ username: adminUsername, password: adminPassword }),
    ).rejects.toThrow('Credenciales inválidas.');
  });
});

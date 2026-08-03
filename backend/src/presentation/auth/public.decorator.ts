import { SetMetadata } from '@nestjs/common';

export const IS_PUBLIC_KEY = 'isPublic';

/**
 * Marca un endpoint como accesible sin autenticación JWT.
 * Leído por JwtAuthGuard, aplicado globalmente a toda la API.
 */
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);

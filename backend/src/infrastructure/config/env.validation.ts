export interface EnvironmentVariables {
  APP_NAME: string;
  NODE_ENV: string;
  PORT: string;
  DATABASE_URL: string;
  OPENROUTER_API_KEY: string;
  OPENROUTER_BASE_URL: string;
  OPENROUTER_MODEL: string;
  JWT_SECRET: string;
  JWT_EXPIRES_IN: string;
  ADMIN_USERNAME: string;
  ADMIN_PASSWORD_HASH: string;
  LOG_LEVEL: string;
}

const REQUIRED_ENV_VARS: (keyof EnvironmentVariables)[] = [
  'APP_NAME',
  'NODE_ENV',
  'PORT',
  'DATABASE_URL',
  'OPENROUTER_API_KEY',
  'OPENROUTER_BASE_URL',
  'OPENROUTER_MODEL',
  'JWT_SECRET',
  'JWT_EXPIRES_IN',
  'ADMIN_USERNAME',
  'ADMIN_PASSWORD_HASH',
  'LOG_LEVEL',
];

export function validateEnv(
  config: Record<string, unknown>,
): Record<string, unknown> {
  const missing = REQUIRED_ENV_VARS.filter((key) => {
    const value = config[key];
    return value === undefined || value === null || value === '';
  });

  if (missing.length > 0) {
    throw new Error(
      `Faltan variables de entorno obligatorias: ${missing.join(', ')}`,
    );
  }

  return config;
}

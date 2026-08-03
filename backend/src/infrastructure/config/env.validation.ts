export interface EnvironmentVariables {
  APP_NAME: string;
  NODE_ENV: string;
  PORT: string;
  DATABASE_URL: string;
  CLAUDE_PROXY_URL: string;
  CLAUDE_API_KEY: string;
  JWT_SECRET: string;
  JWT_EXPIRES_IN: string;
  LOG_LEVEL: string;
}

const REQUIRED_ENV_VARS: (keyof EnvironmentVariables)[] = [
  'APP_NAME',
  'NODE_ENV',
  'PORT',
  'DATABASE_URL',
  'CLAUDE_PROXY_URL',
  'CLAUDE_API_KEY',
  'JWT_SECRET',
  'JWT_EXPIRES_IN',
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

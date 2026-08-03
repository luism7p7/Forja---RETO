import { Email } from './email.vo';

describe('Email', () => {
  it('crea un email válido normalizado a minúsculas', () => {
    const result = Email.create('  Contacto@Acme.COM  ');

    expect(result.isSuccess).toBe(true);
    expect(result.getValue().value).toBe('contacto@acme.com');
  });

  it('rechaza un email vacío', () => {
    const result = Email.create('   ');

    expect(result.isFailure).toBe(true);
  });

  it('rechaza un email con formato inválido', () => {
    const result = Email.create('no-es-un-email');

    expect(result.isFailure).toBe(true);
  });
});

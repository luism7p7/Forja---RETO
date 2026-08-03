import { TaxId } from './tax-id.vo';

describe('TaxId', () => {
  it('crea un identificador fiscal válido normalizado a mayúsculas', () => {
    const result = TaxId.create('rfc123456abc');

    expect(result.isSuccess).toBe(true);
    expect(result.getValue().value).toBe('RFC123456ABC');
  });

  it('rechaza un identificador fiscal vacío', () => {
    const result = TaxId.create('   ');

    expect(result.isFailure).toBe(true);
  });

  it('rechaza un identificador fiscal con formato inválido', () => {
    const result = TaxId.create('a$');

    expect(result.isFailure).toBe(true);
  });
});

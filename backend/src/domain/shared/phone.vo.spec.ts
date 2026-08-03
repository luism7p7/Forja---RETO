import { Phone } from './phone.vo';

describe('Phone', () => {
  it('crea un teléfono válido eliminando espacios y guiones', () => {
    const result = Phone.create('+506 8888-7777');

    expect(result.isSuccess).toBe(true);
    expect(result.getValue().value).toBe('+50688887777');
  });

  it('rechaza un teléfono vacío', () => {
    const result = Phone.create('   ');

    expect(result.isFailure).toBe(true);
  });

  it('rechaza un teléfono con formato inválido', () => {
    const result = Phone.create('abc123');

    expect(result.isFailure).toBe(true);
  });
});

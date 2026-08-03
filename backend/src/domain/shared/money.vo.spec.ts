import { Money } from './money.vo';

describe('Money', () => {
  it('crea un monto válido con moneda normalizada a mayúsculas', () => {
    const result = Money.create(100, 'usd');

    expect(result.isSuccess).toBe(true);
    expect(result.getValue().amount).toBe(100);
    expect(result.getValue().currency).toBe('USD');
  });

  it('usa USD como moneda por defecto', () => {
    const result = Money.create(50);

    expect(result.getValue().currency).toBe('USD');
  });

  it('rechaza un monto negativo', () => {
    const result = Money.create(-10, 'USD');

    expect(result.isFailure).toBe(true);
  });

  it('rechaza un monto no finito', () => {
    const result = Money.create(Infinity, 'USD');

    expect(result.isFailure).toBe(true);
  });

  it('rechaza una moneda que no siga el formato ISO 4217', () => {
    const result = Money.create(10, 'US');

    expect(result.isFailure).toBe(true);
  });

  it('suma dos montos con la misma moneda', () => {
    const a = Money.create(100, 'USD').getValue();
    const b = Money.create(50, 'USD').getValue();

    const result = a.add(b);

    expect(result.isSuccess).toBe(true);
    expect(result.getValue().amount).toBe(150);
  });

  it('rechaza sumar montos con monedas distintas', () => {
    const a = Money.create(100, 'USD').getValue();
    const b = Money.create(50, 'EUR').getValue();

    const result = a.add(b);

    expect(result.isFailure).toBe(true);
  });
});

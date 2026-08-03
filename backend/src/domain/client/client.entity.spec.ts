import { Email } from '../shared/email.vo';
import { Phone } from '../shared/phone.vo';
import { Client } from './client.entity';

describe('Client', () => {
  const email = Email.create('cliente@acme.com').getValue();
  const phone = Phone.create('+50688887777').getValue();

  it('crea un cliente válido y recorta el nombre', () => {
    const result = Client.create({
      name: '  Acme Corp  ',
      email,
      phone,
    });

    expect(result.isSuccess).toBe(true);
    expect(result.getValue().name).toBe('Acme Corp');
    expect(result.getValue().email).toBe(email);
    expect(result.getValue().phone).toBe(phone);
  });

  it('deja company, address y taxId como undefined cuando no se proveen', () => {
    const client = Client.create({
      name: 'Acme Corp',
      email,
      phone,
    }).getValue();

    expect(client.company).toBeUndefined();
    expect(client.address).toBeUndefined();
    expect(client.taxId).toBeUndefined();
  });

  it('rechaza un nombre vacío', () => {
    const result = Client.create({ name: '   ', email, phone });

    expect(result.isFailure).toBe(true);
  });
});

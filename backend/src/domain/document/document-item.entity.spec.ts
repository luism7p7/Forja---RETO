import { UniqueEntityID } from '../common/unique-entity-id';
import { Money } from '../shared/money.vo';
import { DocumentItem } from './document-item.entity';

describe('DocumentItem', () => {
  const unitPrice = Money.create(10, 'USD').getValue();

  it('crea un ítem válido y recorta la descripción', () => {
    const result = DocumentItem.create({
      catalogItemId: new UniqueEntityID(),
      description: '  Consultoría  ',
      quantity: 3,
      unitPrice,
    });

    expect(result.isSuccess).toBe(true);
    expect(result.getValue().description).toBe('Consultoría');
    expect(result.getValue().quantity).toBe(3);
  });

  it('calcula el subtotal como cantidad por precio unitario', () => {
    const item = DocumentItem.create({
      catalogItemId: new UniqueEntityID(),
      description: 'Consultoría',
      quantity: 3,
      unitPrice,
    }).getValue();

    expect(item.subtotal.amount).toBe(30);
    expect(item.subtotal.currency).toBe('USD');
  });

  it('rechaza una descripción vacía', () => {
    const result = DocumentItem.create({
      catalogItemId: new UniqueEntityID(),
      description: '   ',
      quantity: 1,
      unitPrice,
    });

    expect(result.isFailure).toBe(true);
  });

  it('rechaza una cantidad menor o igual a cero', () => {
    const result = DocumentItem.create({
      catalogItemId: new UniqueEntityID(),
      description: 'Consultoría',
      quantity: 0,
      unitPrice,
    });

    expect(result.isFailure).toBe(true);
  });

  it('actualiza la cantidad cuando es válida', () => {
    const item = DocumentItem.create({
      catalogItemId: new UniqueEntityID(),
      description: 'Consultoría',
      quantity: 1,
      unitPrice,
    }).getValue();

    const result = item.updateQuantity(5);

    expect(result.isSuccess).toBe(true);
    expect(item.quantity).toBe(5);
  });

  it('rechaza actualizar la cantidad a un valor inválido', () => {
    const item = DocumentItem.create({
      catalogItemId: new UniqueEntityID(),
      description: 'Consultoría',
      quantity: 1,
      unitPrice,
    }).getValue();

    const result = item.updateQuantity(-1);

    expect(result.isFailure).toBe(true);
    expect(item.quantity).toBe(1);
  });
});

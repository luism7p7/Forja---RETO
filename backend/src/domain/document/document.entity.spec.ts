import { UniqueEntityID } from '../common/unique-entity-id';
import { Money } from '../shared/money.vo';
import { DocumentStatus } from './document-status.enum';
import { DocumentType } from './document-type.enum';
import { Document } from './document.entity';

describe('Document', () => {
  const buildDocument = () =>
    Document.create({
      clientId: new UniqueEntityID(),
      templateId: new UniqueEntityID(),
      type: DocumentType.QUOTE,
      currency: 'usd',
    }).getValue();

  it('crea un documento en estado DRAFT con totales en cero', () => {
    const document = buildDocument();

    expect(document.status).toBe(DocumentStatus.DRAFT);
    expect(document.currency).toBe('USD');
    expect(document.items).toHaveLength(0);
    expect(document.total.amount).toBe(0);
  });

  it('agrega un ítem y recalcula los totales', () => {
    const document = buildDocument();
    const unitPrice = Money.create(50, 'USD').getValue();

    const result = document.addItem({
      catalogItemId: new UniqueEntityID(),
      description: 'Servicio',
      quantity: 2,
      unitPrice,
    });

    expect(result.isSuccess).toBe(true);
    expect(document.items).toHaveLength(1);
    expect(document.subtotal.amount).toBe(100);
    expect(document.total.amount).toBe(100);
  });

  it('rechaza agregar un ítem con moneda distinta a la del documento', () => {
    const document = buildDocument();
    const unitPrice = Money.create(50, 'EUR').getValue();

    const result = document.addItem({
      catalogItemId: new UniqueEntityID(),
      description: 'Servicio',
      quantity: 1,
      unitPrice,
    });

    expect(result.isFailure).toBe(true);
    expect(document.items).toHaveLength(0);
  });

  it('elimina un ítem existente y recalcula los totales', () => {
    const document = buildDocument();
    const unitPrice = Money.create(50, 'USD').getValue();
    document.addItem({
      catalogItemId: new UniqueEntityID(),
      description: 'Servicio',
      quantity: 1,
      unitPrice,
    });
    const itemId = document.items[0].id;

    const result = document.removeItem(itemId);

    expect(result.isSuccess).toBe(true);
    expect(document.items).toHaveLength(0);
    expect(document.subtotal.amount).toBe(0);
  });

  it('rechaza marcar como generado un documento sin ítems', () => {
    const document = buildDocument();

    const result = document.markAsGenerated();

    expect(result.isFailure).toBe(true);
    expect(document.status).toBe(DocumentStatus.DRAFT);
  });

  it('recorre el flujo completo de estados hasta SENT', () => {
    const document = buildDocument();
    const unitPrice = Money.create(50, 'USD').getValue();
    document.addItem({
      catalogItemId: new UniqueEntityID(),
      description: 'Servicio',
      quantity: 1,
      unitPrice,
    });

    expect(document.markAsGenerated().isSuccess).toBe(true);
    expect(document.status).toBe(DocumentStatus.GENERATED);

    expect(document.markAsExported().isSuccess).toBe(true);
    expect(document.status).toBe(DocumentStatus.EXPORTED);

    expect(document.markAsSent().isSuccess).toBe(true);
    expect(document.status).toBe(DocumentStatus.SENT);
  });

  it('rechaza transiciones de estado fuera de orden', () => {
    const document = buildDocument();

    const result = document.markAsExported();

    expect(result.isFailure).toBe(true);
    expect(document.status).toBe(DocumentStatus.DRAFT);
  });

  it('asigna el PDF generado', () => {
    const document = buildDocument();
    const pdf = new Uint8Array([1, 2, 3]);

    document.setPdf(pdf);

    expect(document.pdf).toBe(pdf);
  });

  it('archiva un documento y rechaza archivarlo dos veces', () => {
    const document = buildDocument();

    expect(document.archive().isSuccess).toBe(true);
    expect(document.status).toBe(DocumentStatus.ARCHIVED);

    const secondArchive = document.archive();
    expect(secondArchive.isFailure).toBe(true);
  });
});

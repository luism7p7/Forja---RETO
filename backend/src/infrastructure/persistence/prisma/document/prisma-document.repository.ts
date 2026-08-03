import { Injectable } from '@nestjs/common';
import { Document } from '../../../../domain/document/document.entity';
import { DocumentRepository } from '../../../../domain/document/document.repository';
import { UniqueEntityID } from '../../../../domain/common/unique-entity-id';
import { PrismaService } from '../../../prisma/prisma.service';
import { DocumentMapper } from './document.mapper';

/**
 * Implementación de DocumentRepository sobre Prisma.
 * Se limita a persistencia; no contiene reglas de negocio.
 */
@Injectable()
export class PrismaDocumentRepository implements DocumentRepository {
  constructor(private readonly prisma: PrismaService) {}

  public async findById(id: UniqueEntityID): Promise<Document | null> {
    const raw = await this.prisma.document.findUnique({
      where: { id: id.toValue() },
      include: { items: true },
    });

    if (!raw) {
      return null;
    }

    const result = DocumentMapper.toDomain(raw);
    return result.isSuccess ? result.getValue() : null;
  }

  public async findAll(): Promise<Document[]> {
    const rows = await this.prisma.document.findMany({
      include: { items: true },
    });

    return rows
      .map((raw) => DocumentMapper.toDomain(raw))
      .filter((result) => result.isSuccess)
      .map((result) => result.getValue());
  }

  public async save(document: Document): Promise<void> {
    const data = DocumentMapper.toPersistence(document);

    await this.prisma.document.upsert({
      where: { id: data.id },
      create: {
        id: data.id,
        clientId: data.clientId,
        templateId: data.templateId,
        type: data.type,
        status: data.status,
        currency: data.currency,
        subtotalAmount: data.subtotalAmount,
        taxTotalAmount: data.taxTotalAmount,
        discountTotalAmount: data.discountTotalAmount,
        totalAmount: data.totalAmount,
        pdf: data.pdf ? Buffer.from(data.pdf) : null,
        createdAt: data.createdAt,
        updatedAt: data.updatedAt,
        items: {
          create: data.items.map((item) => ({
            id: item.id,
            catalogItemId: item.catalogItemId,
            description: item.description,
            quantity: item.quantity,
            unitPriceAmount: item.unitPriceAmount,
            unitPriceCurrency: item.unitPriceCurrency,
          })),
        },
      },
      update: {
        clientId: data.clientId,
        templateId: data.templateId,
        type: data.type,
        status: data.status,
        currency: data.currency,
        subtotalAmount: data.subtotalAmount,
        taxTotalAmount: data.taxTotalAmount,
        discountTotalAmount: data.discountTotalAmount,
        totalAmount: data.totalAmount,
        pdf: data.pdf ? Buffer.from(data.pdf) : null,
        updatedAt: data.updatedAt,
        items: {
          deleteMany: {},
          create: data.items.map((item) => ({
            id: item.id,
            catalogItemId: item.catalogItemId,
            description: item.description,
            quantity: item.quantity,
            unitPriceAmount: item.unitPriceAmount,
            unitPriceCurrency: item.unitPriceCurrency,
          })),
        },
      },
    });
  }

  public async delete(id: UniqueEntityID): Promise<void> {
    await this.prisma.document.delete({
      where: { id: id.toValue() },
    });
  }
}

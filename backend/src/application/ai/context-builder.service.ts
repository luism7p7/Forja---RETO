import { DocumentRepository } from '../../domain/document/document.repository';
import { ClientRepository } from '../../domain/client/client.repository';
import { TemplateRepository } from '../../domain/template/template.repository';
import { UniqueEntityID } from '../../domain/common/unique-entity-id';
import { DocumentType } from '../../domain/document/document-type.enum';

export interface BuildContextRequest {
  documentId: string;
}

export interface DocumentGenerationClient {
  name: string;
  email: string;
  phone: string;
  address: string | null;
  taxId: string | null;
}

export interface DocumentGenerationCompany {
  name: string;
}

export interface DocumentGenerationProduct {
  description: string;
  quantity: number;
  unitPrice: number;
  currency: string;
  subtotal: number;
}

export interface DocumentGenerationTemplate {
  name: string;
  content: string;
}

export interface DocumentGenerationConfiguration {
  id: string;
  type: DocumentType;
  currency: string;
  createdAt: string;
  subtotal: number;
  taxTotal: number;
  discountTotal: number;
  total: number;
}

export interface DocumentGenerationContext {
  client: DocumentGenerationClient | null;
  company: DocumentGenerationCompany | null;
  products: DocumentGenerationProduct[];
  template: DocumentGenerationTemplate | null;
  configuration: DocumentGenerationConfiguration;
}

/**
 * Servicio encargado de construir el contexto estructurado que
 * posteriormente consumirá el Prompt Builder. Depende únicamente de
 * interfaces de dominio (Dependency Inversion), nunca de infraestructura
 * concreta.
 */
export class ContextBuilderService {
  constructor(
    private readonly documentRepository: DocumentRepository,
    private readonly clientRepository: ClientRepository,
    private readonly templateRepository: TemplateRepository,
  ) {}

  public async build(
    request: BuildContextRequest,
  ): Promise<DocumentGenerationContext> {
    const document = await this.documentRepository.findById(
      new UniqueEntityID(request.documentId),
    );

    if (!document) {
      throw new Error(
        'Documento no encontrado al construir el contexto de generación.',
      );
    }

    const client = await this.clientRepository.findById(document.clientId);
    const template = await this.templateRepository.findById(
      document.templateId,
    );

    return {
      client: client
        ? {
            name: client.name,
            email: client.email.value,
            phone: client.phone.value,
            address: client.address ?? null,
            taxId: client.taxId?.value ?? null,
          }
        : null,
      company: client?.company ? { name: client.company } : null,
      products: document.items.map((item) => ({
        description: item.description,
        quantity: item.quantity,
        unitPrice: item.unitPrice.amount,
        currency: item.unitPrice.currency,
        subtotal: item.subtotal.amount,
      })),
      template: template
        ? { name: template.name, content: template.content }
        : null,
      configuration: {
        id: document.id.toString(),
        type: document.type,
        currency: document.currency,
        createdAt: document.createdAt.toISOString(),
        subtotal: document.subtotal.amount,
        taxTotal: document.taxTotal.amount,
        discountTotal: document.discountTotal.amount,
        total: document.total.amount,
      },
    };
  }
}

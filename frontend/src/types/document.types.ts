export type DocumentType = 'QUOTE' | 'PROPOSAL' | 'DATASHEET' | 'TENDER';

export type DocumentStatus =
  | 'DRAFT'
  | 'GENERATED'
  | 'EXPORTED'
  | 'SENT'
  | 'ARCHIVED';

export interface DocumentItem {
  id: string;
  catalogItemId: string;
  description: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

export interface Document {
  id: string;
  clientId: string;
  templateId: string;
  type: DocumentType;
  status: DocumentStatus;
  currency: string;
  items: DocumentItem[];
  subtotal: number;
  taxTotal: number;
  discountTotal: number;
  total: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateDocumentRequest {
  clientId: string;
  templateId: string;
  type: DocumentType;
  currency?: string;
}

export interface UpdateDocumentRequest {
  /**
   * El backend solo aplica `currency` en PATCH /documents/:id; el resto de
   * los campos del DTO se ignoran silenciosamente aunque se envíen.
   */
  currency?: string;
}

export interface AddDocumentItemRequest {
  catalogItemId: string;
  description: string;
  unitPrice: number;
  quantity: number;
}

export interface UpdateDocumentItemQuantityRequest {
  quantity: number;
}

export interface GenerateDocumentResponse {
  document: Document;
  pdfBase64: string;
}

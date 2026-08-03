import { apiClient } from '../lib/api-client';
import type {
  AddDocumentItemRequest,
  CreateDocumentRequest,
  Document,
  GenerateDocumentResponse,
  UpdateDocumentItemQuantityRequest,
  UpdateDocumentRequest,
} from '../types/document.types';

export async function getDocuments(): Promise<Document[]> {
  const { data } = await apiClient.get<Document[]>('/documents');
  return data;
}

export async function getDocument(id: string): Promise<Document> {
  const { data } = await apiClient.get<Document>(`/documents/${id}`);
  return data;
}

export async function createDocument(
  request: CreateDocumentRequest,
): Promise<Document> {
  const { data } = await apiClient.post<Document>('/documents', request);
  return data;
}

export async function updateDocument(
  id: string,
  request: UpdateDocumentRequest,
): Promise<Document> {
  const { data } = await apiClient.patch<Document>(
    `/documents/${id}`,
    request,
  );
  return data;
}

export async function deleteDocument(id: string): Promise<void> {
  await apiClient.delete(`/documents/${id}`);
}

export async function addDocumentItem(
  documentId: string,
  request: AddDocumentItemRequest,
): Promise<Document> {
  const { data } = await apiClient.post<Document>(
    `/documents/${documentId}/items`,
    request,
  );
  return data;
}

export async function updateDocumentItemQuantity(
  documentId: string,
  itemId: string,
  request: UpdateDocumentItemQuantityRequest,
): Promise<Document> {
  const { data } = await apiClient.patch<Document>(
    `/documents/${documentId}/items/${itemId}`,
    request,
  );
  return data;
}

export async function removeDocumentItem(
  documentId: string,
  itemId: string,
): Promise<Document> {
  const { data } = await apiClient.delete<Document>(
    `/documents/${documentId}/items/${itemId}`,
  );
  return data;
}

export async function generateDocument(
  id: string,
): Promise<GenerateDocumentResponse> {
  const { data } = await apiClient.post<GenerateDocumentResponse>(
    `/documents/${id}/generate`,
  );
  return data;
}

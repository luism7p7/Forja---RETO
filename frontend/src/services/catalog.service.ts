import { apiClient } from '../lib/api-client';
import type {
  CatalogItem,
  CreateCatalogItemRequest,
  UpdateCatalogItemRequest,
} from '../types/catalog.types';

export async function getCatalogItems(): Promise<CatalogItem[]> {
  const { data } = await apiClient.get<CatalogItem[]>('/catalogs');
  return data;
}

export async function createCatalogItem(
  request: CreateCatalogItemRequest,
): Promise<CatalogItem> {
  const { data } = await apiClient.post<CatalogItem>('/catalogs', request);
  return data;
}

export async function updateCatalogItem(
  id: string,
  request: UpdateCatalogItemRequest,
): Promise<CatalogItem> {
  const { data } = await apiClient.patch<CatalogItem>(
    `/catalogs/${id}`,
    request,
  );
  return data;
}

export async function deleteCatalogItem(id: string): Promise<void> {
  await apiClient.delete(`/catalogs/${id}`);
}

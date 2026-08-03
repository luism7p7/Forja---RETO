export interface CatalogItem {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCatalogItemRequest {
  name: string;
  description: string;
  price: number;
  currency?: string;
  isActive?: boolean;
}

export type UpdateCatalogItemRequest = Partial<CreateCatalogItemRequest>;

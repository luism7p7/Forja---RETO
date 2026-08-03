export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  address?: string;
  taxId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateClientRequest {
  name: string;
  email: string;
  phone: string;
  company?: string;
  address?: string;
  taxId?: string;
}

export type UpdateClientRequest = Partial<CreateClientRequest>;

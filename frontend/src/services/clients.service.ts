import { apiClient } from '../lib/api-client';
import type {
  Client,
  CreateClientRequest,
  UpdateClientRequest,
} from '../types/client.types';

export async function getClients(): Promise<Client[]> {
  const { data } = await apiClient.get<Client[]>('/clients');
  return data;
}

export async function getClient(id: string): Promise<Client> {
  const { data } = await apiClient.get<Client>(`/clients/${id}`);
  return data;
}

export async function createClient(
  request: CreateClientRequest,
): Promise<Client> {
  const { data } = await apiClient.post<Client>('/clients', request);
  return data;
}

export async function updateClient(
  id: string,
  request: UpdateClientRequest,
): Promise<Client> {
  const { data } = await apiClient.patch<Client>(`/clients/${id}`, request);
  return data;
}

export async function deleteClient(id: string): Promise<void> {
  await apiClient.delete(`/clients/${id}`);
}

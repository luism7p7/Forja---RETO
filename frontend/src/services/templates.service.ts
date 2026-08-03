import { apiClient } from '../lib/api-client';
import type {
  CreateTemplateRequest,
  Template,
  UpdateTemplateRequest,
} from '../types/template.types';

export async function getTemplates(): Promise<Template[]> {
  const { data } = await apiClient.get<Template[]>('/templates');
  return data;
}

export async function createTemplate(
  request: CreateTemplateRequest,
): Promise<Template> {
  const { data } = await apiClient.post<Template>('/templates', request);
  return data;
}

export async function updateTemplate(
  id: string,
  request: UpdateTemplateRequest,
): Promise<Template> {
  const { data } = await apiClient.patch<Template>(
    `/templates/${id}`,
    request,
  );
  return data;
}

export async function deleteTemplate(id: string): Promise<void> {
  await apiClient.delete(`/templates/${id}`);
}

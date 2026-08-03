export interface Template {
  id: string;
  name: string;
  description: string;
  content: string;
  version: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTemplateRequest {
  name: string;
  description: string;
  content: string;
  version?: number;
  isActive?: boolean;
}

export type UpdateTemplateRequest = Partial<CreateTemplateRequest>;

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  addDocumentItem,
  createDocument,
  deleteDocument,
  generateDocument,
  getDocument,
  getDocuments,
  removeDocumentItem,
  updateDocument,
  updateDocumentItemQuantity,
} from '../services/documents.service';
import type {
  AddDocumentItemRequest,
  CreateDocumentRequest,
  UpdateDocumentItemQuantityRequest,
  UpdateDocumentRequest,
} from '../types/document.types';

const DOCUMENTS_KEY = ['documents'];
const documentKey = (id: string) => ['documents', id];

export function useDocuments() {
  return useQuery({ queryKey: DOCUMENTS_KEY, queryFn: getDocuments });
}

export function useDocument(id: string | undefined) {
  return useQuery({
    queryKey: documentKey(id ?? ''),
    queryFn: () => getDocument(id as string),
    enabled: Boolean(id),
  });
}

export function useCreateDocument() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (request: CreateDocumentRequest) => createDocument(request),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: DOCUMENTS_KEY });
    },
  });
}

export function useUpdateDocument() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      request,
    }: {
      id: string;
      request: UpdateDocumentRequest;
    }) => updateDocument(id, request),
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({ queryKey: DOCUMENTS_KEY });
      void queryClient.invalidateQueries({
        queryKey: documentKey(variables.id),
      });
    },
  });
}

export function useDeleteDocument() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteDocument(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: DOCUMENTS_KEY });
    },
  });
}

export function useAddDocumentItem() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      documentId,
      request,
    }: {
      documentId: string;
      request: AddDocumentItemRequest;
    }) => addDocumentItem(documentId, request),
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({
        queryKey: documentKey(variables.documentId),
      });
    },
  });
}

export function useUpdateDocumentItemQuantity() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      documentId,
      itemId,
      request,
    }: {
      documentId: string;
      itemId: string;
      request: UpdateDocumentItemQuantityRequest;
    }) => updateDocumentItemQuantity(documentId, itemId, request),
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({
        queryKey: documentKey(variables.documentId),
      });
    },
  });
}

export function useRemoveDocumentItem() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      documentId,
      itemId,
    }: {
      documentId: string;
      itemId: string;
    }) => removeDocumentItem(documentId, itemId),
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({
        queryKey: documentKey(variables.documentId),
      });
    },
  });
}

export function useGenerateDocument() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => generateDocument(id),
    onSuccess: (_data, id) => {
      void queryClient.invalidateQueries({ queryKey: documentKey(id) });
    },
  });
}

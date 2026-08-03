import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  createCatalogItem,
  deleteCatalogItem,
  getCatalogItems,
  updateCatalogItem,
} from '../services/catalog.service';
import type {
  CreateCatalogItemRequest,
  UpdateCatalogItemRequest,
} from '../types/catalog.types';

const CATALOG_KEY = ['catalog'];

export function useCatalog() {
  return useQuery({ queryKey: CATALOG_KEY, queryFn: getCatalogItems });
}

export function useCreateCatalogItem() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (request: CreateCatalogItemRequest) =>
      createCatalogItem(request),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: CATALOG_KEY });
    },
  });
}

export function useUpdateCatalogItem() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      request,
    }: {
      id: string;
      request: UpdateCatalogItemRequest;
    }) => updateCatalogItem(id, request),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: CATALOG_KEY });
    },
  });
}

export function useDeleteCatalogItem() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteCatalogItem(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: CATALOG_KEY });
    },
  });
}

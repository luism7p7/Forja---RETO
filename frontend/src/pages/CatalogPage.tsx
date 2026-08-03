import { useState } from 'react';
import {
  useCatalog,
  useCreateCatalogItem,
  useDeleteCatalogItem,
  useUpdateCatalogItem,
} from '../hooks/useCatalog';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Loading } from '../components/ui/Loading';
import { Modal } from '../components/ui/Modal';
import { Table } from '../components/ui/Table';
import { useToast } from '../components/ui/Toast';
import { CatalogItemForm } from '../components/catalog/CatalogItemForm';
import { ApiError } from '../types/api.types';
import type {
  CatalogItem,
  CreateCatalogItemRequest,
} from '../types/catalog.types';

export function CatalogPage() {
  const { data: items, isLoading } = useCatalog();
  const createItem = useCreateCatalogItem();
  const updateItem = useUpdateCatalogItem();
  const deleteItem = useDeleteCatalogItem();
  const { showToast } = useToast();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<CatalogItem | null>(null);

  function openCreateModal() {
    setEditingItem(null);
    setIsModalOpen(true);
  }

  function openEditModal(item: CatalogItem) {
    setEditingItem(item);
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
    setEditingItem(null);
  }

  function handleSubmit(request: CreateCatalogItemRequest) {
    const mutation = editingItem
      ? updateItem.mutateAsync({ id: editingItem.id, request })
      : createItem.mutateAsync(request);

    mutation
      .then(() => {
        showToast(editingItem ? 'Producto actualizado.' : 'Producto creado.', 'success');
        closeModal();
      })
      .catch((err) => {
        showToast(
          err instanceof ApiError ? err.message : 'No se pudo guardar el producto.',
          'error',
        );
      });
  }

  function handleDelete(item: CatalogItem) {
    if (!window.confirm(`¿Eliminar "${item.name}"?`)) return;
    deleteItem.mutate(item.id, {
      onSuccess: () => showToast('Producto eliminado.', 'success'),
      onError: (err) =>
        showToast(
          err instanceof ApiError ? err.message : 'No se pudo eliminar el producto.',
          'error',
        ),
    });
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-ink-900">Catálogo</h1>
        <Button onClick={openCreateModal}>Nuevo producto</Button>
      </div>

      <Card>
        {isLoading ? (
          <Loading />
        ) : (
          <Table
            data={items ?? []}
            keyExtractor={(item) => item.id}
            emptyMessage="No hay productos en el catálogo todavía."
            columns={[
              { header: 'Nombre', render: (item) => item.name },
              { header: 'Descripción', render: (item) => item.description },
              {
                header: 'Precio',
                render: (item) => `${item.price.toFixed(2)} ${item.currency}`,
              },
              {
                header: 'Estado',
                render: (item) => (
                  <span
                    className={
                      item.isActive ? 'text-success-600' : 'text-ink-400'
                    }
                  >
                    {item.isActive ? 'Activo' : 'Inactivo'}
                  </span>
                ),
              },
              {
                header: 'Acciones',
                render: (item) => (
                  <div className="flex gap-2">
                    <Button
                      variant="secondary"
                      onClick={() => openEditModal(item)}
                    >
                      Editar
                    </Button>
                    <Button variant="danger" onClick={() => handleDelete(item)}>
                      Eliminar
                    </Button>
                  </div>
                ),
              },
            ]}
          />
        )}
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingItem ? 'Editar producto' : 'Nuevo producto'}
      >
        <CatalogItemForm
          initialValues={editingItem ?? undefined}
          onCancel={closeModal}
          onSubmit={handleSubmit}
          isSubmitting={createItem.isPending || updateItem.isPending}
        />
      </Modal>
    </div>
  );
}

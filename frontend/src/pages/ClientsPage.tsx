import { useState } from 'react';
import {
  useClients,
  useCreateClient,
  useDeleteClient,
  useUpdateClient,
} from '../hooks/useClients';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Loading } from '../components/ui/Loading';
import { Modal } from '../components/ui/Modal';
import { Table } from '../components/ui/Table';
import { useToast } from '../components/ui/Toast';
import { ClientForm } from '../components/clients/ClientForm';
import { ApiError } from '../types/api.types';
import type { Client, CreateClientRequest } from '../types/client.types';

export function ClientsPage() {
  const { data: clients, isLoading } = useClients();
  const createClient = useCreateClient();
  const updateClient = useUpdateClient();
  const deleteClient = useDeleteClient();
  const { showToast } = useToast();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);

  function openCreateModal() {
    setEditingClient(null);
    setIsModalOpen(true);
  }

  function openEditModal(client: Client) {
    setEditingClient(client);
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
    setEditingClient(null);
  }

  function handleSubmit(request: CreateClientRequest) {
    const mutation = editingClient
      ? updateClient.mutateAsync({ id: editingClient.id, request })
      : createClient.mutateAsync(request);

    mutation
      .then(() => {
        showToast(
          editingClient ? 'Cliente actualizado.' : 'Cliente creado.',
          'success',
        );
        closeModal();
      })
      .catch((err) => {
        showToast(
          err instanceof ApiError ? err.message : 'No se pudo guardar el cliente.',
          'error',
        );
      });
  }

  function handleDelete(client: Client) {
    if (!window.confirm(`¿Eliminar a "${client.name}"?`)) return;
    deleteClient.mutate(client.id, {
      onSuccess: () => showToast('Cliente eliminado.', 'success'),
      onError: (err) =>
        showToast(
          err instanceof ApiError ? err.message : 'No se pudo eliminar el cliente.',
          'error',
        ),
    });
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-ink-900">Clientes</h1>
        <Button onClick={openCreateModal}>Nuevo cliente</Button>
      </div>

      <Card>
        {isLoading ? (
          <Loading />
        ) : (
          <Table
            data={clients ?? []}
            keyExtractor={(client) => client.id}
            emptyMessage="No hay clientes registrados todavía."
            columns={[
              { header: 'Nombre', render: (client) => client.name },
              { header: 'Email', render: (client) => client.email },
              { header: 'Teléfono', render: (client) => client.phone },
              { header: 'Empresa', render: (client) => client.company ?? '—' },
              {
                header: 'Acciones',
                render: (client) => (
                  <div className="flex gap-2">
                    <Button
                      variant="secondary"
                      onClick={() => openEditModal(client)}
                    >
                      Editar
                    </Button>
                    <Button
                      variant="danger"
                      onClick={() => handleDelete(client)}
                    >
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
        title={editingClient ? 'Editar cliente' : 'Nuevo cliente'}
      >
        <ClientForm
          initialValues={editingClient ?? undefined}
          onCancel={closeModal}
          onSubmit={handleSubmit}
          isSubmitting={createClient.isPending || updateClient.isPending}
        />
      </Modal>
    </div>
  );
}

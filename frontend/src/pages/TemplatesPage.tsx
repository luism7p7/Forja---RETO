import { useState } from 'react';
import {
  useCreateTemplate,
  useDeleteTemplate,
  useTemplates,
  useUpdateTemplate,
} from '../hooks/useTemplates';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Loading } from '../components/ui/Loading';
import { Modal } from '../components/ui/Modal';
import { Table } from '../components/ui/Table';
import { useToast } from '../components/ui/Toast';
import { TemplateForm } from '../components/templates/TemplateForm';
import { ApiError } from '../types/api.types';
import type {
  CreateTemplateRequest,
  Template,
} from '../types/template.types';

export function TemplatesPage() {
  const { data: templates, isLoading } = useTemplates();
  const createTemplate = useCreateTemplate();
  const updateTemplate = useUpdateTemplate();
  const deleteTemplate = useDeleteTemplate();
  const { showToast } = useToast();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<Template | null>(
    null,
  );

  function openCreateModal() {
    setEditingTemplate(null);
    setIsModalOpen(true);
  }

  function openEditModal(template: Template) {
    setEditingTemplate(template);
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
    setEditingTemplate(null);
  }

  function handleSubmit(request: CreateTemplateRequest) {
    const mutation = editingTemplate
      ? updateTemplate.mutateAsync({ id: editingTemplate.id, request })
      : createTemplate.mutateAsync(request);

    mutation
      .then(() => {
        showToast(
          editingTemplate ? 'Plantilla actualizada.' : 'Plantilla creada.',
          'success',
        );
        closeModal();
      })
      .catch((err) => {
        showToast(
          err instanceof ApiError
            ? err.message
            : 'No se pudo guardar la plantilla.',
          'error',
        );
      });
  }

  function handleDelete(template: Template) {
    if (!window.confirm(`¿Eliminar la plantilla "${template.name}"?`)) return;
    deleteTemplate.mutate(template.id, {
      onSuccess: () => showToast('Plantilla eliminada.', 'success'),
      onError: (err) =>
        showToast(
          err instanceof ApiError
            ? err.message
            : 'No se pudo eliminar la plantilla.',
          'error',
        ),
    });
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-ink-900">Plantillas</h1>
        <Button onClick={openCreateModal}>Nueva plantilla</Button>
      </div>

      <Card>
        {isLoading ? (
          <Loading />
        ) : (
          <Table
            data={templates ?? []}
            keyExtractor={(template) => template.id}
            emptyMessage="No hay plantillas creadas todavía."
            columns={[
              { header: 'Nombre', render: (template) => template.name },
              {
                header: 'Descripción',
                render: (template) => template.description,
              },
              { header: 'Versión', render: (template) => template.version },
              {
                header: 'Estado',
                render: (template) => (
                  <span
                    className={
                      template.isActive ? 'text-success-600' : 'text-ink-400'
                    }
                  >
                    {template.isActive ? 'Activa' : 'Inactiva'}
                  </span>
                ),
              },
              {
                header: 'Acciones',
                render: (template) => (
                  <div className="flex gap-2">
                    <Button
                      variant="secondary"
                      onClick={() => openEditModal(template)}
                    >
                      Editar
                    </Button>
                    <Button
                      variant="danger"
                      onClick={() => handleDelete(template)}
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
        title={editingTemplate ? 'Editar plantilla' : 'Nueva plantilla'}
      >
        <TemplateForm
          initialValues={editingTemplate ?? undefined}
          onCancel={closeModal}
          onSubmit={handleSubmit}
          isSubmitting={createTemplate.isPending || updateTemplate.isPending}
        />
      </Modal>
    </div>
  );
}

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useClients } from '../hooks/useClients';
import { useCatalog } from '../hooks/useCatalog';
import { useTemplates } from '../hooks/useTemplates';
import {
  useAddDocumentItem,
  useCreateDocument,
  useDocument,
  useRemoveDocumentItem,
} from '../hooks/useDocuments';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Loading } from '../components/ui/Loading';
import { Select } from '../components/ui/Select';
import { useToast } from '../components/ui/Toast';
import { ClientSelector } from '../components/documents/ClientSelector';
import { ItemSelector } from '../components/documents/ItemSelector';
import { DocumentItemsTable } from '../components/documents/DocumentItemsTable';
import { ApiError } from '../types/api.types';
import type { DocumentType } from '../types/document.types';

const DOCUMENT_TYPE_OPTIONS: { value: DocumentType; label: string }[] = [
  { value: 'QUOTE', label: 'Cotización' },
  { value: 'PROPOSAL', label: 'Propuesta' },
  { value: 'DATASHEET', label: 'Ficha técnica' },
  { value: 'TENDER', label: 'Licitación' },
];

export function NewDocumentPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const { data: clients, isLoading: isLoadingClients } = useClients();
  const { data: catalogItems, isLoading: isLoadingCatalog } = useCatalog();
  const { data: templates, isLoading: isLoadingTemplates } = useTemplates();

  const createDocument = useCreateDocument();
  const addItem = useAddDocumentItem();
  const removeItem = useRemoveDocumentItem();

  const [documentId, setDocumentId] = useState<string | null>(null);
  const { data: document } = useDocument(documentId ?? undefined);

  const [clientId, setClientId] = useState('');
  const [templateId, setTemplateId] = useState('');
  const [type, setType] = useState<DocumentType>('QUOTE');
  const [currency, setCurrency] = useState('USD');

  const activeTemplates = (templates ?? []).filter((t) => t.isActive);
  const activeCatalogItems = (catalogItems ?? []).filter((i) => i.isActive);

  function handleCreateDraft() {
    if (!clientId || !templateId) return;
    createDocument.mutate(
      { clientId, templateId, type, currency },
      {
        onSuccess: (created) => {
          setDocumentId(created.id);
          showToast('Borrador de documento creado.', 'success');
        },
        onError: (err) =>
          showToast(
            err instanceof ApiError
              ? err.message
              : 'No se pudo crear el documento.',
            'error',
          ),
      },
    );
  }

  function handleAddItem(input: {
    catalogItemId: string;
    description: string;
    unitPrice: number;
    quantity: number;
  }) {
    if (!documentId) return;
    addItem.mutate(
      { documentId, request: input },
      {
        onError: (err) =>
          showToast(
            err instanceof ApiError
              ? err.message
              : 'No se pudo agregar el producto.',
            'error',
          ),
      },
    );
  }

  function handleRemoveItem(itemId: string) {
    if (!documentId) return;
    removeItem.mutate(
      { documentId, itemId },
      {
        onError: (err) =>
          showToast(
            err instanceof ApiError
              ? err.message
              : 'No se pudo quitar el producto.',
            'error',
          ),
      },
    );
  }

  const isLoadingReferenceData =
    isLoadingClients || isLoadingCatalog || isLoadingTemplates;

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-semibold text-ink-900">Nuevo documento</h1>

      {!documentId ? (
        <Card>
          {isLoadingReferenceData ? (
            <Loading />
          ) : (
            <div className="flex flex-col gap-4">
              <ClientSelector
                clients={clients ?? []}
                value={clientId}
                onChange={setClientId}
              />
              <Select
                id="document-template"
                label="Plantilla"
                placeholder="Seleccioná una plantilla"
                value={templateId}
                onChange={(event) => setTemplateId(event.target.value)}
                options={activeTemplates.map((template) => ({
                  value: template.id,
                  label: template.name,
                }))}
                required
              />
              <Select
                id="document-type"
                label="Tipo de documento"
                value={type}
                onChange={(event) =>
                  setType(event.target.value as DocumentType)
                }
                options={DOCUMENT_TYPE_OPTIONS}
                required
              />
              <Select
                id="document-currency"
                label="Moneda"
                value={currency}
                onChange={(event) => setCurrency(event.target.value)}
                options={[
                  { value: 'USD', label: 'USD' },
                  { value: 'EUR', label: 'EUR' },
                  { value: 'MXN', label: 'MXN' },
                ]}
                required
              />
              <div className="flex justify-end">
                <Button
                  onClick={handleCreateDraft}
                  disabled={
                    !clientId || !templateId || createDocument.isPending
                  }
                >
                  {createDocument.isPending ? 'Creando…' : 'Crear borrador'}
                </Button>
              </div>
            </div>
          )}
        </Card>
      ) : (
        <>
          <Card>
            <h2 className="mb-3 text-sm font-semibold text-ink-700">
              Agregar productos
            </h2>
            <ItemSelector
              catalogItems={activeCatalogItems}
              onAdd={handleAddItem}
              isSubmitting={addItem.isPending}
            />
          </Card>

          <Card>
            <DocumentItemsTable
              items={document?.items ?? []}
              currency={document?.currency ?? currency}
              onRemove={handleRemoveItem}
              isRemoving={removeItem.isPending}
            />
            {document && (
              <p className="mt-3 text-right text-sm font-medium text-ink-900">
                Total: {document.total.toFixed(2)} {document.currency}
              </p>
            )}
          </Card>

          <div className="flex justify-end">
            <Button
              onClick={() => navigate(`/documents/${documentId}/preview`)}
              disabled={!document || document.items.length === 0}
            >
              Continuar a vista previa
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

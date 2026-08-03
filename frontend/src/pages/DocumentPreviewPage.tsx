import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDocument, useGenerateDocument } from '../hooks/useDocuments';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Loading } from '../components/ui/Loading';
import { useToast } from '../components/ui/Toast';
import { DocumentItemsTable } from '../components/documents/DocumentItemsTable';
import { StatusBadge, TypeBadge } from '../components/documents/StatusBadge';
import { ApiError } from '../types/api.types';

function base64ToPdfBlob(pdfBase64: string): Blob {
  const byteCharacters = atob(pdfBase64);
  const byteNumbers = new Array<number>(byteCharacters.length);
  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }
  return new Blob([new Uint8Array(byteNumbers)], { type: 'application/pdf' });
}

function downloadPdf(blob: Blob, documentId: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `documento-${documentId}.pdf`;
  link.click();
  URL.revokeObjectURL(url);
}

export function DocumentPreviewPage() {
  const { id } = useParams<{ id: string }>();
  const { data: doc, isLoading } = useDocument(id);
  const generateDocument = useGenerateDocument();
  const { showToast } = useToast();
  const [pdfBlob, setPdfBlob] = useState<Blob | null>(null);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  function handleGenerate() {
    if (!id) return;
    generateDocument.mutate(id, {
      onSuccess: (response) => {
        const blob = base64ToPdfBlob(response.pdfBase64);
        setPdfBlob(blob);
        setPdfUrl(URL.createObjectURL(blob));
        showToast('PDF generado correctamente.', 'success');
      },
      onError: (err) =>
        showToast(
          err instanceof ApiError ? err.message : 'No se pudo generar el PDF.',
          'error',
        ),
    });
  }

  if (isLoading) return <Loading />;
  if (!doc || !id) {
    return <p className="text-sm text-ink-500">Documento no encontrado.</p>;
  }

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-semibold text-ink-900">
        Vista previa del documento
      </h1>

      <Card>
        <dl className="grid grid-cols-2 gap-y-3 text-sm">
          <dt className="text-ink-500">Tipo</dt>
          <dd><TypeBadge type={doc.type} /></dd>
          <dt className="text-ink-500">Estado</dt>
          <dd><StatusBadge status={doc.status} /></dd>
          <dt className="text-ink-500">Total</dt>
          <dd className="font-medium text-ink-900">
            {doc.total.toFixed(2)} {doc.currency}
          </dd>
        </dl>
      </Card>

      <Card>
        <DocumentItemsTable items={doc.items} currency={doc.currency} />
      </Card>

      <div className="flex justify-end gap-2">
        <Button onClick={handleGenerate} disabled={generateDocument.isPending}>
          {generateDocument.isPending ? 'Generando…' : 'Generar PDF'}
        </Button>
        {pdfBlob && (
          <Button variant="secondary" onClick={() => downloadPdf(pdfBlob, id)}>
            Descargar PDF
          </Button>
        )}
      </div>

      {pdfUrl && (
        <Card>
          <iframe
            title="Vista previa del PDF"
            src={pdfUrl}
            className="h-[600px] w-full rounded-lg border border-ink-200"
          />
        </Card>
      )}
    </div>
  );
}

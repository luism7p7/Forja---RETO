import type { DocumentStatus, DocumentType } from '../../types/document.types';

const STATUS_LABELS: Record<DocumentStatus, string> = {
  DRAFT: 'Borrador',
  GENERATED: 'Generado',
  EXPORTED: 'Exportado',
  SENT: 'Enviado',
  ARCHIVED: 'Archivado',
};

const STATUS_CLASSES: Record<DocumentStatus, string> = {
  DRAFT: 'bg-ink-100 text-ink-600',
  GENERATED: 'bg-steel-100 text-steel-700',
  EXPORTED: 'bg-brand-100 text-brand-700',
  SENT: 'bg-success-300/40 text-success-700',
  ARCHIVED: 'bg-ink-200 text-ink-500',
};

export function StatusBadge({ status }: { status: DocumentStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_CLASSES[status]}`}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}

const TYPE_LABELS: Record<DocumentType, string> = {
  QUOTE: 'Cotización',
  PROPOSAL: 'Propuesta',
  DATASHEET: 'Ficha técnica',
  TENDER: 'Licitación',
};

export function TypeBadge({ type }: { type: DocumentType }) {
  return (
    <span className="inline-flex items-center rounded-full border border-ink-200 px-2.5 py-0.5 text-xs font-medium text-ink-600">
      {TYPE_LABELS[type]}
    </span>
  );
}

export { STATUS_LABELS, TYPE_LABELS };

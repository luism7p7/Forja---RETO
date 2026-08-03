import { useMemo, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { useClients } from '../hooks/useClients';
import { useCatalog } from '../hooks/useCatalog';
import { useDocuments } from '../hooks/useDocuments';
import { Card } from '../components/ui/Card';
import { Loading } from '../components/ui/Loading';
import { Button } from '../components/ui/Button';
import { BoxIcon, FileTextIcon, PencilIcon, UsersIcon } from '../components/ui/icons';
import { DonutChart } from '../components/charts/DonutChart';
import { BarChart } from '../components/charts/BarChart';
import { TrendChart } from '../components/charts/TrendChart';
import { STATUS_LABELS, StatusBadge, TYPE_LABELS } from '../components/documents/StatusBadge';
import type { Document, DocumentStatus, DocumentType } from '../types/document.types';

const STATUS_COLORS: Record<DocumentStatus, string> = {
  DRAFT: 'var(--color-ink-300)',
  GENERATED: 'var(--color-steel-500)',
  EXPORTED: 'var(--color-brand-500)',
  SENT: 'var(--color-success-500)',
  ARCHIVED: 'var(--color-ink-500)',
};

const MONTH_FORMATTER = new Intl.DateTimeFormat('es', { month: 'short' });

function StatCard({
  label,
  value,
  icon,
  accent,
}: {
  label: string;
  value: ReactNode;
  icon: ReactNode;
  accent: string;
}) {
  return (
    <Card className="flex items-center gap-4">
      <div
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg"
        style={{ backgroundColor: `${accent}1a`, color: accent }}
      >
        {icon}
      </div>
      <div>
        <p className="text-sm text-ink-500">{label}</p>
        <p className="mt-0.5 text-2xl font-semibold text-ink-900">{value}</p>
      </div>
    </Card>
  );
}

function lastSixMonths(): { key: string; label: string }[] {
  const months: { key: string; label: string }[] = [];
  const now = new Date();
  for (let i = 5; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    months.push({
      key: `${date.getFullYear()}-${date.getMonth()}`,
      label: MONTH_FORMATTER.format(date),
    });
  }
  return months;
}

export function DashboardPage() {
  const navigate = useNavigate();
  const { data: clients, isLoading: isLoadingClients } = useClients();
  const { data: catalogItems, isLoading: isLoadingCatalog } = useCatalog();
  const { data: documents, isLoading: isLoadingDocuments } = useDocuments();

  const statusCounts = useMemo(() => {
    const counts: Record<DocumentStatus, number> = {
      DRAFT: 0,
      GENERATED: 0,
      EXPORTED: 0,
      SENT: 0,
      ARCHIVED: 0,
    };
    for (const doc of documents ?? []) {
      counts[doc.status] += 1;
    }
    return counts;
  }, [documents]);

  const typeCounts = useMemo(() => {
    const counts: Record<DocumentType, number> = {
      QUOTE: 0,
      PROPOSAL: 0,
      DATASHEET: 0,
      TENDER: 0,
    };
    for (const doc of documents ?? []) {
      counts[doc.type] += 1;
    }
    return counts;
  }, [documents]);

  const clientsById = useMemo(() => {
    const map = new Map<string, string>();
    for (const client of clients ?? []) {
      map.set(client.id, client.name);
    }
    return map;
  }, [clients]);

  const topClients = useMemo(() => {
    const counts = new Map<string, number>();
    for (const doc of documents ?? []) {
      counts.set(doc.clientId, (counts.get(doc.clientId) ?? 0) + 1);
    }
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([clientId, count]) => ({
        label: clientsById.get(clientId) ?? 'Cliente',
        value: count,
      }));
  }, [documents, clientsById]);

  const monthlyTrend = useMemo(() => {
    const months = lastSixMonths();
    const counts = new Map(months.map((month) => [month.key, 0]));
    for (const doc of documents ?? []) {
      const date = new Date(doc.createdAt);
      const key = `${date.getFullYear()}-${date.getMonth()}`;
      if (counts.has(key)) {
        counts.set(key, (counts.get(key) ?? 0) + 1);
      }
    }
    return months.map((month) => ({
      label: month.label,
      value: counts.get(month.key) ?? 0,
    }));
  }, [documents]);

  const recentDocuments = useMemo(() => {
    return [...(documents ?? [])]
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      )
      .slice(0, 6);
  }, [documents]);

  const totalPipelineValue = useMemo(() => {
    const totalsByCurrency = new Map<string, number>();
    for (const doc of documents ?? []) {
      totalsByCurrency.set(
        doc.currency,
        (totalsByCurrency.get(doc.currency) ?? 0) + doc.total,
      );
    }
    return [...totalsByCurrency.entries()];
  }, [documents]);

  const isLoading = isLoadingClients || isLoadingCatalog || isLoadingDocuments;

  if (isLoading) return <Loading />;

  const documentCount = documents?.length ?? 0;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-ink-900">Dashboard</h1>
          <p className="text-sm text-ink-500">
            Resumen general de la actividad en Forja AI Studio.
          </p>
        </div>
        <Button onClick={() => navigate('/documents/new')}>
          Nuevo documento
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Clientes"
          value={clients?.length ?? 0}
          icon={<UsersIcon />}
          accent="var(--color-steel-600)"
        />
        <StatCard
          label="Productos activos"
          value={catalogItems?.filter((item) => item.isActive).length ?? 0}
          icon={<BoxIcon />}
          accent="var(--color-success-600)"
        />
        <StatCard
          label="Documentos totales"
          value={documentCount}
          icon={<FileTextIcon />}
          accent="var(--color-brand-600)"
        />
        <StatCard
          label="Borradores"
          value={statusCounts.DRAFT}
          icon={<PencilIcon />}
          accent="var(--color-warning-600)"
        />
      </div>

      {totalPipelineValue.length > 0 && (
        <Card>
          <p className="text-sm text-ink-500">Valor total en documentos</p>
          <p className="mt-1 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            {totalPipelineValue.map(([currency, total]) => (
              <span key={currency} className="text-2xl font-semibold text-ink-900">
                {total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}{' '}
                <span className="text-base font-medium text-ink-500">{currency}</span>
              </span>
            ))}
          </p>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="mb-4 text-sm font-semibold text-ink-700">
            Documentos por estado
          </h2>
          <DonutChart
            centerLabel="documentos"
            data={(Object.keys(STATUS_LABELS) as DocumentStatus[]).map((status) => ({
              label: STATUS_LABELS[status],
              value: statusCounts[status],
              color: STATUS_COLORS[status],
            }))}
          />
        </Card>

        <Card>
          <h2 className="mb-4 text-sm font-semibold text-ink-700">
            Documentos creados (últimos 6 meses)
          </h2>
          <TrendChart data={monthlyTrend} />
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="mb-4 text-sm font-semibold text-ink-700">
            Documentos por tipo
          </h2>
          <BarChart
            color="var(--color-steel-500)"
            data={(Object.keys(TYPE_LABELS) as DocumentType[]).map((type) => ({
              label: TYPE_LABELS[type],
              value: typeCounts[type],
            }))}
          />
        </Card>

        <Card>
          <h2 className="mb-4 text-sm font-semibold text-ink-700">
            Top 5 clientes por documentos
          </h2>
          <BarChart
            data={topClients}
            emptyMessage="Todavía no hay documentos asociados a clientes."
          />
        </Card>
      </div>

      <Card>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-ink-700">
            Documentos recientes
          </h2>
          <Button variant="secondary" onClick={() => navigate('/history')}>
            Ver historial
          </Button>
        </div>
        {recentDocuments.length === 0 ? (
          <p className="text-sm text-ink-500">Todavía no hay documentos.</p>
        ) : (
          <ul className="divide-y divide-ink-100">
            {recentDocuments.map((doc: Document) => (
              <li
                key={doc.id}
                className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
              >
                <div className="flex flex-1 flex-wrap items-center gap-2">
                  <span className="font-medium text-ink-900">
                    {clientsById.get(doc.clientId) ?? doc.clientId}
                  </span>
                  <span className="text-ink-400">·</span>
                  <span className="text-ink-500">{TYPE_LABELS[doc.type]}</span>
                  <StatusBadge status={doc.status} />
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-ink-600">
                    {doc.total.toFixed(2)} {doc.currency}
                  </span>
                  <Button
                    variant="secondary"
                    onClick={() => navigate(`/documents/${doc.id}/preview`)}
                  >
                    Ver
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}

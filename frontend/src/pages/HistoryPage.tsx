import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDocuments } from '../hooks/useDocuments';
import { useClients } from '../hooks/useClients';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Loading } from '../components/ui/Loading';
import { Table } from '../components/ui/Table';
import { Button } from '../components/ui/Button';
import { StatusBadge, TypeBadge } from '../components/documents/StatusBadge';

export function HistoryPage() {
  const { data: documents, isLoading: isLoadingDocuments } = useDocuments();
  const { data: clients, isLoading: isLoadingClients } = useClients();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const clientsById = useMemo(() => {
    const map = new Map<string, string>();
    for (const client of clients ?? []) {
      map.set(client.id, client.name);
    }
    return map;
  }, [clients]);

  const filteredDocuments = useMemo(() => {
    if (!documents) return [];
    const term = search.trim().toLowerCase();
    if (!term) return documents;
    return documents.filter((doc) => {
      const clientName = clientsById.get(doc.clientId)?.toLowerCase() ?? '';
      return (
        clientName.includes(term) ||
        doc.type.toLowerCase().includes(term) ||
        doc.status.toLowerCase().includes(term)
      );
    });
  }, [documents, clientsById, search]);

  const isLoading = isLoadingDocuments || isLoadingClients;

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-semibold text-ink-900">Historial</h1>

      <Card>
        <Input
          id="history-search"
          label="Buscar por cliente, tipo o estado"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </Card>

      <Card>
        {isLoading ? (
          <Loading />
        ) : (
          <Table
            data={filteredDocuments}
            keyExtractor={(doc) => doc.id}
            emptyMessage="No se encontraron documentos."
            columns={[
              {
                header: 'Cliente',
                render: (doc) => clientsById.get(doc.clientId) ?? doc.clientId,
              },
              { header: 'Tipo', render: (doc) => <TypeBadge type={doc.type} /> },
              { header: 'Estado', render: (doc) => <StatusBadge status={doc.status} /> },
              {
                header: 'Total',
                render: (doc) => `${doc.total.toFixed(2)} ${doc.currency}`,
              },
              {
                header: 'Creado',
                render: (doc) =>
                  new Date(doc.createdAt).toLocaleDateString(),
              },
              {
                header: 'Acciones',
                render: (doc) => (
                  <Button
                    variant="secondary"
                    onClick={() => navigate(`/documents/${doc.id}/preview`)}
                  >
                    Ver
                  </Button>
                ),
              },
            ]}
          />
        )}
      </Card>
    </div>
  );
}

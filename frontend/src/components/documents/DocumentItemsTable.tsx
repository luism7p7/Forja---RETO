import type { DocumentItem } from '../../types/document.types';
import { Button } from '../ui/Button';
import { Table } from '../ui/Table';

interface DocumentItemsTableProps {
  items: DocumentItem[];
  currency: string;
  onRemove?: (itemId: string) => void;
  isRemoving?: boolean;
}

export function DocumentItemsTable({
  items,
  currency,
  onRemove,
  isRemoving,
}: DocumentItemsTableProps) {
  const columns = [
    { header: 'Descripción', render: (item: DocumentItem) => item.description },
    { header: 'Cantidad', render: (item: DocumentItem) => item.quantity },
    {
      header: 'Precio unitario',
      render: (item: DocumentItem) =>
        `${item.unitPrice.toFixed(2)} ${currency}`,
    },
    {
      header: 'Subtotal',
      render: (item: DocumentItem) => `${item.subtotal.toFixed(2)} ${currency}`,
    },
    ...(onRemove
      ? [
          {
            header: 'Acciones',
            render: (item: DocumentItem) => (
              <Button
                variant="danger"
                disabled={isRemoving}
                onClick={() => onRemove(item.id)}
              >
                Quitar
              </Button>
            ),
          },
        ]
      : []),
  ];

  return (
    <Table
      data={items}
      keyExtractor={(item) => item.id}
      emptyMessage="Todavía no agregaste productos."
      columns={columns}
    />
  );
}

import { useState } from 'react';
import type { CatalogItem } from '../../types/catalog.types';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';

interface ItemSelectorProps {
  catalogItems: CatalogItem[];
  onAdd: (input: {
    catalogItemId: string;
    description: string;
    unitPrice: number;
    quantity: number;
  }) => void;
  isSubmitting: boolean;
}

export function ItemSelector({
  catalogItems,
  onAdd,
  isSubmitting,
}: ItemSelectorProps) {
  const [catalogItemId, setCatalogItemId] = useState('');
  const [quantity, setQuantity] = useState('1');

  const selected = catalogItems.find((item) => item.id === catalogItemId);

  function handleAdd() {
    if (!selected) return;
    onAdd({
      catalogItemId: selected.id,
      description: selected.description,
      unitPrice: selected.price,
      quantity: Number(quantity) || 1,
    });
    setCatalogItemId('');
    setQuantity('1');
  }

  return (
    <div className="flex items-end gap-3">
      <div className="flex-1">
        <Select
          id="item-catalog-select"
          label="Producto"
          placeholder="Seleccioná un producto"
          value={catalogItemId}
          onChange={(event) => setCatalogItemId(event.target.value)}
          options={catalogItems.map((item) => ({
            value: item.id,
            label: `${item.name} — ${item.price.toFixed(2)} ${item.currency}`,
          }))}
        />
      </div>
      <div className="w-24">
        <Input
          id="item-quantity"
          label="Cantidad"
          type="number"
          min="1"
          value={quantity}
          onChange={(event) => setQuantity(event.target.value)}
        />
      </div>
      <Button
        type="button"
        onClick={handleAdd}
        disabled={!selected || isSubmitting}
      >
        Agregar
      </Button>
    </div>
  );
}

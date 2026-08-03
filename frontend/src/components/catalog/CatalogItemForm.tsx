import { useState, type FormEvent } from 'react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import type {
  CatalogItem,
  CreateCatalogItemRequest,
} from '../../types/catalog.types';

interface CatalogItemFormProps {
  initialValues?: CatalogItem;
  onSubmit: (request: CreateCatalogItemRequest) => void;
  onCancel: () => void;
  isSubmitting: boolean;
}

export function CatalogItemForm({
  initialValues,
  onSubmit,
  onCancel,
  isSubmitting,
}: CatalogItemFormProps) {
  const [name, setName] = useState(initialValues?.name ?? '');
  const [description, setDescription] = useState(
    initialValues?.description ?? '',
  );
  const [price, setPrice] = useState(String(initialValues?.price ?? ''));
  const [currency, setCurrency] = useState(initialValues?.currency ?? 'USD');
  const [isActive, setIsActive] = useState(initialValues?.isActive ?? true);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onSubmit({
      name,
      description,
      price: Number(price),
      currency,
      isActive,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input
        id="item-name"
        label="Nombre"
        value={name}
        onChange={(event) => setName(event.target.value)}
        required
      />
      <Input
        id="item-description"
        label="Descripción"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        required
      />
      <Input
        id="item-price"
        label="Precio"
        type="number"
        step="0.01"
        min="0"
        value={price}
        onChange={(event) => setPrice(event.target.value)}
        required
      />
      <Input
        id="item-currency"
        label="Moneda"
        value={currency}
        onChange={(event) => setCurrency(event.target.value.toUpperCase())}
        maxLength={3}
        required
      />
      <label className="flex items-center gap-2 text-sm text-ink-700">
        <input
          type="checkbox"
          checked={isActive}
          onChange={(event) => setIsActive(event.target.checked)}
        />
        Activo
      </label>
      <div className="mt-2 flex justify-end gap-2">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Guardando…' : 'Guardar'}
        </Button>
      </div>
    </form>
  );
}

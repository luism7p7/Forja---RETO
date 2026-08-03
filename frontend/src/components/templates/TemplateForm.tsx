import { useState, type FormEvent } from 'react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import type {
  CreateTemplateRequest,
  Template,
} from '../../types/template.types';

interface TemplateFormProps {
  initialValues?: Template;
  onSubmit: (request: CreateTemplateRequest) => void;
  onCancel: () => void;
  isSubmitting: boolean;
}

export function TemplateForm({
  initialValues,
  onSubmit,
  onCancel,
  isSubmitting,
}: TemplateFormProps) {
  const [name, setName] = useState(initialValues?.name ?? '');
  const [description, setDescription] = useState(
    initialValues?.description ?? '',
  );
  const [content, setContent] = useState(initialValues?.content ?? '');
  const [isActive, setIsActive] = useState(initialValues?.isActive ?? true);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onSubmit({ name, description, content, isActive });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input
        id="template-name"
        label="Nombre"
        value={name}
        onChange={(event) => setName(event.target.value)}
        required
      />
      <Input
        id="template-description"
        label="Descripción"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        required
      />
      <div className="flex flex-col gap-1">
        <label
          htmlFor="template-content"
          className="text-sm font-medium text-ink-700"
        >
          Contenido
        </label>
        <textarea
          id="template-content"
          value={content}
          onChange={(event) => setContent(event.target.value)}
          rows={8}
          required
          className="rounded-lg border border-ink-300 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
        />
      </div>
      <label className="flex items-center gap-2 text-sm text-ink-700">
        <input
          type="checkbox"
          checked={isActive}
          onChange={(event) => setIsActive(event.target.checked)}
        />
        Activa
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

import { useState, type FormEvent } from 'react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import type { Client, CreateClientRequest } from '../../types/client.types';

interface ClientFormProps {
  initialValues?: Client;
  onSubmit: (request: CreateClientRequest) => void;
  onCancel: () => void;
  isSubmitting: boolean;
}

export function ClientForm({
  initialValues,
  onSubmit,
  onCancel,
  isSubmitting,
}: ClientFormProps) {
  const [name, setName] = useState(initialValues?.name ?? '');
  const [email, setEmail] = useState(initialValues?.email ?? '');
  const [phone, setPhone] = useState(initialValues?.phone ?? '');
  const [company, setCompany] = useState(initialValues?.company ?? '');
  const [address, setAddress] = useState(initialValues?.address ?? '');
  const [taxId, setTaxId] = useState(initialValues?.taxId ?? '');

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onSubmit({
      name,
      email,
      phone,
      company: company || undefined,
      address: address || undefined,
      taxId: taxId || undefined,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input
        id="client-name"
        label="Nombre"
        value={name}
        onChange={(event) => setName(event.target.value)}
        required
      />
      <Input
        id="client-email"
        label="Email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
      />
      <Input
        id="client-phone"
        label="Teléfono"
        value={phone}
        onChange={(event) => setPhone(event.target.value)}
        required
      />
      <Input
        id="client-company"
        label="Empresa"
        value={company}
        onChange={(event) => setCompany(event.target.value)}
      />
      <Input
        id="client-address"
        label="Dirección"
        value={address}
        onChange={(event) => setAddress(event.target.value)}
      />
      <Input
        id="client-taxId"
        label="RFC / Tax ID"
        value={taxId}
        onChange={(event) => setTaxId(event.target.value)}
      />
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

import type { Client } from '../../types/client.types';
import { Select } from '../ui/Select';

interface ClientSelectorProps {
  clients: Client[];
  value: string;
  onChange: (clientId: string) => void;
}

export function ClientSelector({
  clients,
  value,
  onChange,
}: ClientSelectorProps) {
  return (
    <Select
      id="document-client"
      label="Cliente"
      placeholder="Seleccioná un cliente"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      options={clients.map((client) => ({
        value: client.id,
        label: `${client.name} (${client.email})`,
      }))}
      required
    />
  );
}

interface BarDatum {
  label: string;
  value: number;
}

interface BarChartProps {
  data: BarDatum[];
  color?: string;
  formatValue?: (value: number) => string;
  emptyMessage?: string;
}

export function BarChart({
  data,
  color = 'var(--color-brand-500)',
  formatValue,
  emptyMessage = 'Sin datos todavía.',
}: BarChartProps) {
  if (data.length === 0) {
    return <p className="text-sm text-ink-500">{emptyMessage}</p>;
  }

  const max = Math.max(...data.map((item) => item.value), 1);

  return (
    <div className="flex flex-col gap-3">
      {data.map((item) => (
        <div key={item.label} className="flex items-center gap-3">
          <span className="w-28 shrink-0 truncate text-sm text-ink-600" title={item.label}>
            {item.label}
          </span>
          <div className="h-3 flex-1 overflow-hidden rounded-full bg-ink-100">
            <div
              className="h-full rounded-full transition-[width] duration-500 ease-out"
              style={{
                width: `${Math.max((item.value / max) * 100, item.value > 0 ? 4 : 0)}%`,
                backgroundColor: color,
              }}
            />
          </div>
          <span className="w-12 shrink-0 text-right text-sm font-medium text-ink-900">
            {formatValue ? formatValue(item.value) : item.value}
          </span>
        </div>
      ))}
    </div>
  );
}

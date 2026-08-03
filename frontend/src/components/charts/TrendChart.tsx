import { useId } from 'react';

interface TrendPoint {
  label: string;
  value: number;
}

interface TrendChartProps {
  data: TrendPoint[];
  color?: string;
  height?: number;
}

const WIDTH = 480;
const PADDING_X = 12;
const PADDING_Y = 16;

export function TrendChart({
  data,
  color = 'var(--color-brand-500)',
  height = 160,
}: TrendChartProps) {
  const gradientId = `trend-gradient-${useId()}`;
  const max = Math.max(...data.map((point) => point.value), 1);
  const stepX =
    data.length > 1 ? (WIDTH - PADDING_X * 2) / (data.length - 1) : 0;

  const points = data.map((point, index) => ({
    ...point,
    x: PADDING_X + index * stepX,
    y:
      height -
      PADDING_Y -
      (point.value / max) * (height - PADDING_Y * 2),
  }));

  const linePath = points
    .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`)
    .join(' ');

  const lastPoint = points[points.length - 1];
  const areaPath =
    points.length > 0
      ? `${linePath} L ${lastPoint.x} ${height - PADDING_Y} L ${PADDING_X} ${height - PADDING_Y} Z`
      : '';

  return (
    <div className="w-full">
      <svg
        viewBox={`0 0 ${WIDTH} ${height}`}
        className="w-full"
        preserveAspectRatio="none"
        style={{ height }}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.35" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {points.length > 0 && (
          <>
            <path d={areaPath} fill={`url(#${gradientId})`} stroke="none" />
            <path
              d={linePath}
              fill="none"
              stroke={color}
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {points.map((point) => (
              <circle
                key={point.label}
                cx={point.x}
                cy={point.y}
                r={3.5}
                fill="white"
                stroke={color}
                strokeWidth={2}
              />
            ))}
          </>
        )}
      </svg>
      <div className="mt-1 flex justify-between text-xs text-ink-500">
        {data.map((point) => (
          <span key={point.label}>{point.label}</span>
        ))}
      </div>
    </div>
  );
}

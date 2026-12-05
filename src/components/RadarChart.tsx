import React from 'react';

export interface RadarMetric {
  label: string;
  score: number;
  target: number;
}

interface RadarChartProps {
  metrics: RadarMetric[];
  size?: number;
  compact?: boolean;
}

/**
 * Clean executive hexagonal SVG Radar Chart comparing current competency score
 * against role benchmark (target). Zero external charting dependencies.
 */
export const RadarChart: React.FC<RadarChartProps> = ({
  metrics,
  size = 280,
  compact = false,
}) => {
  const cx = size / 2;
  const cy = size / 2;
  const radius = compact ? size * 0.31 : size * 0.32;
  const count = metrics.length;
  const levels = [25, 50, 75, 100];

  const getPoint = (index: number, valuePercent: number) => {
    const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
    const r = (Math.max(0, Math.min(100, valuePercent)) / 100) * radius;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  };

  const toPolygonPoints = (values: number[]) =>
    values
      .map((v, i) => {
        const p = getPoint(i, v);
        return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
      })
      .join(' ');

  const targetPoints = toPolygonPoints(metrics.map((m) => m.target));
  const scorePoints = toPolygonPoints(metrics.map((m) => m.score));

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className="mx-auto h-auto w-full max-w-[320px] overflow-visible"
      role="img"
      aria-label="Gráfica radial de competencias evaluadas frente a meta del rol"
    >
      {/* Concentric grid polygons */}
      {levels.map((lvl) => (
        <polygon
          key={lvl}
          points={toPolygonPoints(metrics.map(() => lvl))}
          fill={lvl === 100 ? '#F8FAFC' : 'none'}
          stroke="#E2E8F0"
          strokeWidth="1"
        />
      ))}

      {/* Axis spokes */}
      {metrics.map((m, i) => {
        const edge = getPoint(i, 100);
        return (
          <line
            key={m.label}
            x1={cx}
            y1={cy}
            x2={edge.x}
            y2={edge.y}
            stroke="#E2E8F0"
            strokeWidth="1"
          />
        );
      })}

      {/* Target Benchmark Polygon */}
      <polygon
        points={targetPoints}
        fill="rgba(15, 23, 42, 0.04)"
        stroke="#64748B"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        className="transition-all duration-500"
      />

      {/* Evaluated Score Polygon */}
      <polygon
        points={scorePoints}
        fill="rgba(0, 56, 255, 0.14)"
        stroke="#0038FF"
        strokeWidth="2.25"
        strokeLinejoin="round"
        className="transition-all duration-500"
      />

      {/* Vertex Nodes & Labels */}
      {metrics.map((m, i) => {
        const pt = getPoint(i, m.score);
        const labelPt = getPoint(i, compact ? 127 : 124);
        const gap = m.score - m.target;
        const textAnchor =
          Math.abs(labelPt.x - cx) < 10
            ? 'middle'
            : labelPt.x > cx
              ? 'start'
              : 'end';

        return (
          <g key={m.label}>
            <circle
              cx={pt.x}
              cy={pt.y}
              r="4.2"
              fill={gap <= -12 ? '#D97706' : '#0038FF'}
              stroke="#FFFFFF"
              strokeWidth="2"
              className="transition-all duration-500"
            />
            <text
              x={labelPt.x}
              y={labelPt.y}
              textAnchor={textAnchor}
              dominantBaseline="middle"
              fill="#0F172A"
              fontSize={compact ? '9.5' : '10'}
              fontWeight="700"
            >
              {m.label}
            </text>
            <text
              x={labelPt.x}
              y={labelPt.y + 12}
              textAnchor={textAnchor}
              dominantBaseline="middle"
              fill={gap <= -12 ? '#B45309' : '#0038FF'}
              fontSize="9"
              fontWeight="700"
            >
              {m.score}%
            </text>
          </g>
        );
      })}
    </svg>
  );
};

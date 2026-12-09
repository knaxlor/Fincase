import React, { useEffect, useState } from 'react';
import type {
  BilingualText,
  EventChartData,
  LanguageMode,
  MetricKey,
  MetricLabelMeta,
  QuarterMetricSnapshot,
  SecondaryLanguage,
} from '../types/simulator';
import type { RoleThemeStyles } from '../utils/themes';
import { pickMetricLabel, pickMetricShort, pickText } from '../utils/gameLogic';

// ============================================================================
// 1. 12-QUARTER HISTORICAL MULTI-LINE TREND CHART (PURE RESPONSIVE SVG)
// ============================================================================
interface QuarterlyTrendChartProps {
  snapshots: QuarterMetricSnapshot[];
  metricLabels: Record<MetricKey, MetricLabelMeta>;
  language: LanguageMode;
  theme: RoleThemeStyles;
  compact?: boolean;
}

const LINE_SPECS: {
  key: MetricKey;
  color: string;
  dashed?: boolean;
}[] = [
  { key: 'liquidity', color: '#10B981' },
  { key: 'profitability', color: '#38BDF8' },
  { key: 'marketTrust', color: '#F59E0B' },
  { key: 'risk', color: '#EF4444', dashed: true },
];

function buildSmoothPath(coords: { x: number; y: number }[]): string {
  if (coords.length === 0) return '';
  if (coords.length === 1) return `M ${coords[0].x} ${coords[0].y}`;
  let d = `M ${coords[0].x.toFixed(1)} ${coords[0].y.toFixed(1)}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const p0 = coords[i];
    const p1 = coords[i + 1];
    const cx = ((p0.x + p1.x) / 2).toFixed(1);
    d += ` C ${cx} ${p0.y.toFixed(1)}, ${cx} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
  }
  return d;
}

export const QuarterlyTrendChart: React.FC<QuarterlyTrendChartProps> = ({
  snapshots,
  metricLabels,
  language,
  theme,
  compact = false,
}) => {
  const [selectedIdx, setSelectedIdx] = useState<number>(
    Math.max(0, snapshots.length - 1)
  );
  const [focusedKey, setFocusedKey] = useState<MetricKey | null>(null);

  useEffect(() => {
    setSelectedIdx(Math.max(0, snapshots.length - 1));
  }, [snapshots.length]);

  const safeSnapshots =
    snapshots.length > 0
      ? snapshots
      : [
          {
            label: 'Start',
            quarterNumber: 0,
            metrics: { liquidity: 50, profitability: 50, marketTrust: 50, risk: 40 },
          },
        ];

  const activeIdx = Math.min(selectedIdx, safeSnapshots.length - 1);
  const activeSnap = safeSnapshots[activeIdx];

  const width = 560;
  const height = compact ? 156 : 196;
  const padL = 28;
  const padR = 20;
  const padT = 14;
  const padB = 26;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const totalSlots = Math.max(safeSnapshots.length - 1, 1);
  const getX = (idx: number) =>
    safeSnapshots.length === 1
      ? padL + plotW / 2
      : padL + (idx / totalSlots) * plotW;
  const getY = (val: number) => padT + ((100 - Math.max(0, Math.min(100, val))) / 100) * plotH;

  return (
    <div className="space-y-2.5">
      {/* Interactive Legend & Active Quarter Readout */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {LINE_SPECS.map((spec) => {
            const isDimmed = focusedKey !== null && focusedKey !== spec.key;
            return (
              <button
                key={spec.key}
                type="button"
                onClick={() =>
                  setFocusedKey((prev) => (prev === spec.key ? null : spec.key))
                }
                className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[10px] font-medium transition-opacity cursor-pointer ${
                  isDimmed
                    ? 'border-white/5 bg-white/[0.02] text-slate-500 opacity-50'
                    : 'border-white/10 bg-white/[0.04] text-slate-200'
                }`}
              >
                <span
                  className="h-2 w-2 rounded-full shrink-0"
                  style={{ backgroundColor: spec.color }}
                />
                <span>{pickMetricLabel(metricLabels[spec.key], language)}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 rounded-lg bg-black/35 px-2.5 py-1 text-[10px] tabular-nums text-slate-300">
          <span className={`font-bold ${theme.accentText}`}>{activeSnap.label}</span>
          {LINE_SPECS.map((spec) => (
            <span key={spec.key} className="inline-flex items-center gap-0.5">
              <span className="text-slate-500">
                {pickMetricShort(metricLabels[spec.key], language)}:
              </span>
              <strong style={{ color: spec.color }}>
                {activeSnap.metrics[spec.key]}
              </strong>
            </span>
          ))}
        </div>
      </div>

      {/* Responsive SVG Chart */}
      <div className="w-full overflow-hidden rounded-xl border border-white/10 bg-black/30 px-2 pt-2 pb-1">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto block"
          role="img"
          aria-label="Quarterly Metrics Trend"
        >
          {/* Horizontal gridlines (0, 25, 50, 75, 100) */}
          {[0, 25, 50, 75, 100].map((tick) => {
            const y = getY(tick);
            return (
              <g key={tick}>
                <line
                  x1={padL}
                  y1={y}
                  x2={width - padR}
                  y2={y}
                  stroke="#FFFFFF"
                  strokeOpacity={tick === 50 ? 0.14 : 0.06}
                  strokeDasharray={tick === 50 ? '3 3' : undefined}
                />
                <text
                  x={padL - 6}
                  y={y + 3}
                  textAnchor="end"
                  fill="#64748B"
                  fontSize="9"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          {/* Vertical highlight line on active quarter */}
          <line
            x1={getX(activeIdx)}
            y1={padT}
            x2={getX(activeIdx)}
            y2={height - padB}
            stroke="#FFFFFF"
            strokeOpacity="0.2"
            strokeDasharray="2 2"
          />

          {/* 4 Metric Curves */}
          {LINE_SPECS.map((spec) => {
            const coords = safeSnapshots.map((snap, idx) => ({
              x: getX(idx),
              y: getY(snap.metrics[spec.key]),
            }));
            const pathD = buildSmoothPath(coords);
            const opacity =
              focusedKey === null || focusedKey === spec.key ? 1 : 0.18;

            return (
              <g key={spec.key} opacity={opacity}>
                <path
                  d={pathD}
                  fill="none"
                  stroke={spec.color}
                  strokeWidth={focusedKey === spec.key ? 2.8 : 2}
                  strokeDasharray={spec.dashed ? '5 3' : undefined}
                  strokeLinecap="round"
                />
                {coords.map((pt, idx) => (
                  <circle
                    key={idx}
                    cx={pt.x}
                    cy={pt.y}
                    r={idx === activeIdx ? 3.8 : 2.2}
                    fill={spec.color}
                    stroke={theme.appearance === 'light' ? '#FFFFFF' : '#0A0E17'}
                    strokeWidth="1"
                  />
                ))}
              </g>
            );
          })}

          {/* X-axis labels & interactive tap columns */}
          {safeSnapshots.map((snap, idx) => {
            const x = getX(idx);
            const showLabel =
              safeSnapshots.length <= 7 ||
              idx === 0 ||
              idx === safeSnapshots.length - 1 ||
              idx % 2 === 0;
            const hitW =
              safeSnapshots.length === 1
                ? plotW
                : plotW / Math.max(1, safeSnapshots.length - 1);

            return (
              <g key={`${snap.label}-${idx}`}>
                {showLabel && (
                  <text
                    x={x}
                    y={height - 8}
                    textAnchor="middle"
                    fill={
                      idx === activeIdx
                        ? theme.appearance === 'light'
                          ? '#0F172A'
                          : '#F8FAFC'
                        : '#64748B'
                    }
                    fontSize="9"
                    fontWeight={idx === activeIdx ? 600 : 400}
                  >
                    {snap.quarterNumber === 0
                      ? 'Start'
                      : safeSnapshots.length <= 5
                        ? snap.label
                        : snap.label.replace(/\s*•\s*/g, ' ')}
                  </text>
                )}
                <rect
                  x={x - hitW / 2}
                  y={padT}
                  width={hitW}
                  height={plotH + padB}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setSelectedIdx(idx)}
                  onClick={() => setSelectedIdx(idx)}
                />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};

// ============================================================================
// 2. CONTEXTUAL EMBEDDED EVENT MINI-CHART (LINE OR BAR)
// ============================================================================
interface EventMiniChartProps {
  chartData: EventChartData;
  language: LanguageMode;
  dualSecondary: SecondaryLanguage;
  theme: RoleThemeStyles;
}

export const EventMiniChart: React.FC<EventMiniChartProps> = ({
  chartData,
  language,
  dualSecondary,
  theme,
}) => {
  const primaryColor =
    theme.id === 'dutch-golden-age'
      ? '#38BDF8'
      : theme.id === 'central-bank-mpc'
        ? '#D8B673'
        : theme.id === 'medieval-treasury'
          ? '#F59E0B'
          : theme.id === 'turkish-sme'
            ? '#14B8A6'
            : theme.id === 'great-depression-1929'
              ? '#B89758'
              : '#10B981';
  const secondaryColor = '#38BDF8';
  const highlightColor = '#EF4444';

  const values = chartData.points.flatMap((p) =>
    p.secondaryValue !== undefined ? [p.value, p.secondaryValue] : [p.value]
  );
  if (chartData.thresholdValue !== undefined) {
    values.push(chartData.thresholdValue);
  }
  const minRaw = Math.min(...values);
  const maxRaw = Math.max(...values);
  const minVal = chartData.type === 'bar' ? Math.min(0, minRaw) : minRaw * 0.92;
  const maxVal = maxRaw * 1.12 || 1;
  const range = Math.max(0.01, maxVal - minVal);

  const width = 460;
  const height = 118;
  const padL = 28;
  const padR = 28;
  const padT = 22;
  const padB = 22;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const toY = (v: number) => padT + ((maxVal - v) / range) * plotH;
  const unit = chartData.unit ?? '';
  const resolvePointLabel = (lbl: string | BilingualText) =>
    typeof lbl === 'string' ? lbl : pickText(lbl, language, dualSecondary);

  return (
    <div className={`rounded-xl border p-3 space-y-2 ${theme.recessedBox}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="text-[11px] font-semibold text-slate-200 truncate">
            {pickText(chartData.title, language, dualSecondary)}
          </div>
          {chartData.subtitle && (
            <div className="text-[10px] text-slate-500 truncate">
              {pickText(chartData.subtitle, language, dualSecondary)}
            </div>
          )}
        </div>

        {chartData.primaryLabel && (
          <div className="flex items-center gap-2 text-[10px] text-slate-400">
            <span className="inline-flex items-center gap-1">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: primaryColor }}
              />
              {pickText(chartData.primaryLabel, language, dualSecondary)}
            </span>
            {chartData.secondaryLabel && (
              <span className="inline-flex items-center gap-1">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: secondaryColor }}
                />
                {pickText(chartData.secondaryLabel, language, dualSecondary)}
              </span>
            )}
          </div>
        )}
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto block"
        role="img"
        aria-label={chartData.title.en}
      >
        {/* Optional threshold line */}
        {chartData.thresholdValue !== undefined && (
          <g>
            <line
              x1={padL}
              y1={toY(chartData.thresholdValue)}
              x2={width - padR}
              y2={toY(chartData.thresholdValue)}
              stroke="#F59E0B"
              strokeOpacity="0.55"
              strokeDasharray="4 3"
              strokeWidth="1"
            />
            {chartData.thresholdLabel && (
              <text
                x={width - padR}
                y={toY(chartData.thresholdValue) - 4}
                textAnchor="end"
                fill="#F59E0B"
                fontSize="9"
                fontWeight="600"
              >
                {pickText(chartData.thresholdLabel, language, dualSecondary)}
              </text>
            )}
          </g>
        )}

        {chartData.type === 'line' ? (
          (() => {
            const count = Math.max(1, chartData.points.length - 1);
            const coords = chartData.points.map((pt, i) => ({
              x: padL + (i / count) * plotW,
              y: toY(pt.value),
              pt,
            }));
            const lineD = buildSmoothPath(coords);
            const areaD = `${lineD} L ${coords[coords.length - 1].x.toFixed(1)} ${height - padB} L ${coords[0].x.toFixed(1)} ${height - padB} Z`;

            return (
              <g>
                <path d={areaD} fill={primaryColor} fillOpacity="0.12" />
                <path
                  d={lineD}
                  fill="none"
                  stroke={primaryColor}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                {coords.map((c, idx) => (
                  <g key={idx}>
                    <circle
                      cx={c.x}
                      cy={c.y}
                      r={c.pt.highlight ? 4 : 2.6}
                      fill={c.pt.highlight ? highlightColor : primaryColor}
                      stroke={theme.appearance === 'light' ? '#FFFFFF' : '#0A0E17'}
                      strokeWidth="1.2"
                    />
                    <text
                      x={c.x}
                      y={c.y - 7}
                      textAnchor="middle"
                      fill={
                        c.pt.highlight
                          ? theme.appearance === 'light'
                            ? '#B91C1C'
                            : '#FCA5A5'
                          : theme.appearance === 'light'
                            ? '#1E293B'
                            : '#CBD5E1'
                      }
                      fontSize="9"
                      fontWeight={c.pt.highlight ? '700' : '500'}
                    >
                      {c.pt.value}
                      {unit}
                    </text>
                    <text
                      x={c.x}
                      y={height - 6}
                      textAnchor="middle"
                      fill="#64748B"
                      fontSize="9"
                    >
                      {resolvePointLabel(c.pt.label)}
                    </text>
                  </g>
                ))}
              </g>
            );
          })()
        ) : (
          /* Bar Chart */
          <g>
            {chartData.points.map((pt, idx) => {
              const slotW = plotW / chartData.points.length;
              const centerX = padL + slotW * idx + slotW / 2;
              const hasSecond = pt.secondaryValue !== undefined;
              const barW = Math.min(34, hasSecond ? slotW * 0.28 : slotW * 0.42);
              const baseY = height - padB;
              const bar1Y = toY(pt.value);
              const bar1H = Math.max(3, baseY - bar1Y);
              const bar1X = hasSecond ? centerX - barW - 2 : centerX - barW / 2;

              return (
                <g key={idx}>
                  <rect
                    x={bar1X}
                    y={bar1Y}
                    width={barW}
                    height={bar1H}
                    rx="4"
                    fill={pt.highlight ? highlightColor : primaryColor}
                    fillOpacity="0.82"
                  />
                  <text
                    x={bar1X + barW / 2}
                    y={bar1Y - 5}
                    textAnchor="middle"
                    fill={
                      pt.highlight
                        ? theme.appearance === 'light'
                          ? '#B91C1C'
                          : '#FCA5A5'
                        : theme.appearance === 'light'
                          ? '#1E293B'
                          : '#E2E8F0'
                    }
                    fontSize="9"
                    fontWeight="600"
                  >
                    {pt.value}
                    {unit}
                  </text>

                  {hasSecond && pt.secondaryValue !== undefined && (
                    <>
                      <rect
                        x={centerX + 2}
                        y={toY(pt.secondaryValue)}
                        width={barW}
                        height={Math.max(3, baseY - toY(pt.secondaryValue))}
                        rx="4"
                        fill={secondaryColor}
                        fillOpacity="0.8"
                      />
                      <text
                        x={centerX + 2 + barW / 2}
                        y={toY(pt.secondaryValue) - 5}
                        textAnchor="middle"
                        fill={theme.appearance === 'light' ? '#0369A1' : '#BAE6FD'}
                        fontSize="9"
                        fontWeight="600"
                      >
                        {pt.secondaryValue}
                        {unit}
                      </text>
                    </>
                  )}

                  <text
                    x={centerX}
                    y={height - 6}
                    textAnchor="middle"
                    fill="#94A3B8"
                    fontSize="9"
                  >
                    {resolvePointLabel(pt.label)}
                  </text>
                </g>
              );
            })}
          </g>
        )}
      </svg>
    </div>
  );
};

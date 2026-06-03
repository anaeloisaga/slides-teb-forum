import React, { useEffect, useState } from 'react';
import { colors } from '../theme';

const MONTHS = ['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'];

// Solar production index (peaks summer)
const SOLAR  = [22, 30, 50, 66, 76, 90, 92, 84, 62, 42, 26, 18];
// Energy demand index (peaks winter)
const DEMAND = [82, 76, 66, 54, 46, 40, 38, 42, 52, 64, 76, 84];

const W = 520, H = 200;
const PAD = { top: 48, right: 16, bottom: 28, left: 28 };
const CHART_W = W - PAD.left - PAD.right;
const CHART_H = H - PAD.top - PAD.bottom;
const BAR_W = CHART_W / MONTHS.length;
const MAX_VAL = 100;

function scaleY(v) { return PAD.top + CHART_H - (v / MAX_VAL) * CHART_H; }
function scaleX(i) { return PAD.left + i * BAR_W + BAR_W / 2; }

const ORANGE  = '#FF8C00';
const GREEN   = '#0B6E4F';
const SURPLUS = '#a0a0a0';
const NEED    = '#444444';
const CURVE   = '#FF8C00';

function DemandCurve() {
  const pts = MONTHS.map((_, i) => `${scaleX(i)},${scaleY(DEMAND[i])}`).join(' ');
  return (
    <polyline
      points={pts}
      fill="none"
      stroke={CURVE}
      strokeWidth={2.5}
      strokeLinejoin="round"
      strokeLinecap="round"
    />
  );
}

// Problem chart — plain orange bars + demand curve
function ProblemChart({ progress }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
      {/* Grid lines */}
      {[25, 50, 75, 100].map(v => (
        <line key={v}
          x1={PAD.left} y1={scaleY(v)}
          x2={W - PAD.right} y2={scaleY(v)}
          stroke="#ffffff08" strokeWidth={1}
        />
      ))}

      {/* Bars */}
      {MONTHS.map((m, i) => {
        const barH = (SOLAR[i] / MAX_VAL) * CHART_H * progress;
        const y = PAD.top + CHART_H - barH;
        return (
          <rect key={m}
            x={PAD.left + i * BAR_W + 2}
            y={y}
            width={BAR_W - 4}
            height={barH}
            fill={ORANGE}
            opacity={0.85}
            rx={2}
          />
        );
      })}

      {/* Demand curve */}
      <DemandCurve />

      {/* X axis labels */}
      {MONTHS.map((m, i) => (
        <text key={m}
          x={scaleX(i)} y={H - 6}
          textAnchor="middle"
          fontSize={9} fill="#888" fontFamily="JetBrains Mono, monospace"
        >{m}</text>
      ))}

      {/* Legend */}
      <rect x={PAD.left} y={PAD.top - 20} width={10} height={10} fill={ORANGE} rx={2} />
      <text x={PAD.left + 14} y={PAD.top - 11} fontSize={9} fill="#aaa" fontFamily="Instrument Sans, Inter, sans-serif">Solar production</text>
      <line x1={PAD.left + 100} y1={PAD.top - 15} x2={PAD.left + 118} y2={PAD.top - 15}
        stroke={CURVE} strokeWidth={2.5} />
      <text x={PAD.left + 122} y={PAD.top - 11} fontSize={9} fill="#aaa" fontFamily="Instrument Sans, Inter, sans-serif">Energy demand</text>
    </svg>
  );
}

// Solution chart — bars split into self-use / surplus / deficit, with layer labels
function SolutionChart({ progress }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
      {/* Grid lines */}
      {[25, 50, 75, 100].map(v => (
        <line key={v}
          x1={PAD.left} y1={scaleY(v)}
          x2={W - PAD.right} y2={scaleY(v)}
          stroke="#ffffff08" strokeWidth={1}
        />
      ))}

      {/* Flexibility Trading band */}
      <rect
        x={PAD.left} y={6}
        width={CHART_W} height={16}
        fill={`${ORANGE}15`}
        stroke={`${ORANGE}40`} strokeWidth={0.5} strokeDasharray="4 3"
        rx={2}
      />
      <text x={PAD.left + CHART_W / 2} y={17}
        textAnchor="middle" fontSize={8} fill={ORANGE}
        fontFamily="JetBrains Mono, monospace" fontWeight={600} letterSpacing={1}>
        FLEXIBILITY TRADING
      </text>

      {/* Bars — split into orange (self-use), light grey (surplus), dark (deficit) */}
      {MONTHS.map((m, i) => {
        const solarH   = (SOLAR[i]  / MAX_VAL) * CHART_H * progress;
        const demandH  = (DEMAND[i] / MAX_VAL) * CHART_H;
        const selfUse  = Math.min(solarH, demandH * progress);
        const surplus  = Math.max(0, solarH - demandH * progress);
        const deficit  = Math.max(0, demandH * progress - solarH);
        const baseY    = PAD.top + CHART_H;

        return (
          <g key={m}>
            {/* Self-consumed solar (orange) */}
            <rect
              x={PAD.left + i * BAR_W + 2} y={baseY - selfUse}
              width={BAR_W - 4} height={selfUse}
              fill={ORANGE} opacity={0.85} rx={2}
            />
            {/* Surplus (light grey — above demand line) */}
            {surplus > 0 && (
              <rect
                x={PAD.left + i * BAR_W + 2} y={baseY - selfUse - surplus}
                width={BAR_W - 4} height={surplus}
                fill={SURPLUS} opacity={0.5} rx={2}
              />
            )}
            {/* Additional need (dark grey — grid import) */}
            {deficit > 0 && (
              <rect
                x={PAD.left + i * BAR_W + 2} y={baseY - selfUse - deficit}
                width={BAR_W - 4} height={deficit}
                fill={NEED} opacity={0.7} rx={2}
              />
            )}
          </g>
        );
      })}

      {/* Demand curve */}
      <DemandCurve />

      {/* Annotations */}
      <text x={scaleX(1)}  y={scaleY(DEMAND[1]) - 22} textAnchor="middle"
        fontSize={8} fill={GREEN} fontFamily="Instrument Sans, Inter, sans-serif" fontWeight={700}>
        Intelligent
      </text>
      <text x={scaleX(1)}  y={scaleY(DEMAND[1]) - 12} textAnchor="middle"
        fontSize={8} fill={GREEN} fontFamily="Instrument Sans, Inter, sans-serif" fontWeight={700}>
        Procurement
      </text>

      <text x={scaleX(6)}  y={scaleY(DEMAND[6]) - 22} textAnchor="middle"
        fontSize={8} fill={SURPLUS} fontFamily="Instrument Sans, Inter, sans-serif" fontWeight={700}>
        PV Surplus
      </text>
      <text x={scaleX(6)}  y={scaleY(DEMAND[6]) - 12} textAnchor="middle"
        fontSize={8} fill={SURPLUS} fontFamily="Instrument Sans, Inter, sans-serif" fontWeight={700}>
        Marketing
      </text>

      <text x={scaleX(10)} y={scaleY(DEMAND[10]) - 22} textAnchor="middle"
        fontSize={8} fill={GREEN} fontFamily="Instrument Sans, Inter, sans-serif" fontWeight={700}>
        Intelligent
      </text>
      <text x={scaleX(10)} y={scaleY(DEMAND[10]) - 12} textAnchor="middle"
        fontSize={8} fill={GREEN} fontFamily="Instrument Sans, Inter, sans-serif" fontWeight={700}>
        Procurement
      </text>

      {/* X axis labels */}
      {MONTHS.map((m, i) => (
        <text key={m}
          x={scaleX(i)} y={H - 6}
          textAnchor="middle"
          fontSize={9} fill="#888" fontFamily="JetBrains Mono, monospace"
        >{m}</text>
      ))}

      {/* Legend */}
      <rect x={PAD.left} y={PAD.top - 20} width={10} height={10} fill={ORANGE} rx={2} />
      <text x={PAD.left + 14} y={PAD.top - 11} fontSize={9} fill="#aaa" fontFamily="Instrument Sans, Inter, sans-serif">Self-consumption</text>
      <rect x={PAD.left + 108} y={PAD.top - 20} width={10} height={10} fill={SURPLUS} opacity={0.5} rx={2} />
      <text x={PAD.left + 122} y={PAD.top - 11} fontSize={9} fill="#aaa" fontFamily="Instrument Sans, Inter, sans-serif">Surplus</text>
      <rect x={PAD.left + 172} y={PAD.top - 20} width={10} height={10} fill={NEED} opacity={0.7} rx={2} />
      <text x={PAD.left + 186} y={PAD.top - 11} fontSize={9} fill="#aaa" fontFamily="Instrument Sans, Inter, sans-serif">Grid need</text>
    </svg>
  );
}

export default function EnergySeasonalChart({ lightMode = false }) {
  const [progress, setProgress] = useState(0);

  const chartBg = lightMode ? '#f5f2ee' : '#0d0d0d';
  const problemBorderColor = lightMode ? '#dedad4' : '#1e1e1e';
  const solutionBorderColor = lightMode ? 'rgba(255,140,0,0.3)' : '#FF8C0020';
  const sectionLabelColor = lightMode ? '#444444' : '#888888';

  useEffect(() => {
    let start = null;
    const duration = 1200;
    function step(ts) {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      // ease out
      setProgress(1 - Math.pow(1 - p, 3));
      if (p < 1) requestAnimationFrame(step);
    }
    const id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, []);

  const font = '"Instrument Sans", Inter, system-ui, sans-serif';
  const mono = '"JetBrains Mono", monospace';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: '100%' }}>
      {/* Problem */}
      <div>
        <div style={{ fontSize: 11, fontWeight: 800, color: sectionLabelColor, fontFamily: font, marginBottom: 6, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          The problem
        </div>
        <div style={{ background: chartBg, border: `1px solid ${problemBorderColor}`, borderRadius: 8, padding: '10px 8px 4px', overflow: 'hidden' }}>
          <ProblemChart progress={progress} />
        </div>
      </div>

      {/* Solution */}
      <div>
        <div style={{ fontSize: 11, fontWeight: 800, color: '#FF8C00', fontFamily: font, marginBottom: 6, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          Our solution
        </div>
        <div style={{ background: chartBg, border: `1px solid ${solutionBorderColor}`, borderRadius: 8, padding: '10px 8px 4px', overflow: 'hidden' }}>
          <SolutionChart progress={progress} />
        </div>
      </div>
    </div>
  );
}

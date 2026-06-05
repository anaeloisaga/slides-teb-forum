import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Deck, Slide, Notes } from 'spectacle';
import '@fontsource/nunito/800.css';
import '@fontsource/nunito/900.css';
import AnimatedStat from './components/AnimatedStat';
import ConsumerIcons from './components/ConsumerIcons';
import RenewableGrowthChart from './components/RenewableGrowthChart';
import VPPArchitecture from './components/VPPArchitecture';
import ResponseTimeline from './components/ResponseTimeline';
import DemandResponseDemo from './components/DemandResponseDemo';
import GridFlowDemo from './components/GridFlowDemo';
import ThankYouBackground from './components/ThankYouBackground';
import GridBackground from './components/GridBackground';
import EnergySeasonalChart from './components/EnergySeasonalChart';

// ─── Flexa brand colors (overrides shared theme for this deck) ────────────────
const colors = {
  bg:           '#000000',
  bgAlt:        '#0a0a0a',
  surface:      '#111111',
  surfaceLight: '#1e1e1e',
  primary:      '#FF8C00',   // Flexa orange
  secondary:    '#0B6E4F',   // Flexa green
  accent:       '#FF8C00',   // orange (same, used as warm accent)
  accentGreen:  '#0B6E4F',
  cream:        '#FCF9ED',
  danger:       '#ef4444',
  success:      '#0B6E4F',   // remap success → Flexa green
  text:         '#FFFFFF',
  textMuted:    '#CCCCCC',
  textDim:      '#888888',
  grid:         '#FF8C00',
  battery:      '#0B6E4F',
  solar:        '#FF8C00',
};

// ─── Flexa logo component ─────────────────────────────────────────────────────
const FlexaLogo = ({ height = 28 }) => (
  <img src="/flexa-logo.png" alt="Flexa" style={{ height, width: 'auto', display: 'block' }} />
);

// ─── Constants ────────────────────────────────────────────────────────────────
const SLIDE_PAD = '40px 56px';
const bg = colors.bg;
const TOTAL = 7;
const font = '"Instrument Sans", Inter, system-ui, sans-serif';
const mono = '"JetBrains Mono", monospace';

// ─── Type scale ───────────────────────────────────────────────────────────────
const T = {
  Statement: ({ children, color = colors.text, size = 40 }) => (
    <div style={{ fontSize: size, fontWeight: 800, lineHeight: 1.2, color, fontFamily: font }}>
      {children}
    </div>
  ),
  Title: ({ children, color = colors.primary }) => (
    <h2 style={{ fontSize: 30, fontWeight: 800, lineHeight: 1.2, color, margin: '0 0 4px', fontFamily: font }}>
      {children}
    </h2>
  ),
  Label: ({ children, color = colors.textDim }) => (
    <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color, fontFamily: mono, marginBottom: 4 }}>
      {children}
    </div>
  ),
  Lead: ({ children, color = colors.textMuted, style = {} }) => (
    <p style={{ fontSize: 16, fontWeight: 400, lineHeight: 1.6, color, margin: '0 0 12px', fontFamily: font, ...style }}>
      {children}
    </p>
  ),
  Body: ({ children, color = colors.textMuted, style = {} }) => (
    <p style={{ fontSize: 14, fontWeight: 400, lineHeight: 1.6, color, margin: '0 0 8px', fontFamily: font, ...style }}>
      {children}
    </p>
  ),
  Cap: ({ children, color = colors.textDim, style = {} }) => (
    <p style={{ fontSize: 12, fontWeight: 400, lineHeight: 1.5, color, margin: 0, fontFamily: font, ...style }}>
      {children}
    </p>
  ),
  Em: ({ children, color = colors.primary }) => (
    <span style={{ color, fontWeight: 600 }}>{children}</span>
  ),
  StatLg: ({ children, color = colors.primary }) => (
    <div style={{ fontSize: 40, fontWeight: 800, fontFamily: font, color, lineHeight: 1.1 }}>
      {children}
    </div>
  ),
  StatMd: ({ children, color = colors.primary }) => (
    <div style={{ fontSize: 24, fontWeight: 700, fontFamily: font, color, lineHeight: 1.2 }}>
      {children}
    </div>
  ),
};

// ─── Layout helpers ───────────────────────────────────────────────────────────
const Row = ({ children, gap = 20, style = {} }) => (
  <div style={{ display: 'flex', gap, ...style }}>{children}</div>
);
const Col = ({ children, flex = 1, gap = 10, style = {} }) => (
  <div style={{ display: 'flex', flexDirection: 'column', flex, gap, ...style }}>{children}</div>
);
const Rule = ({ color, my = 12 }) => (
  <div style={{ height: 1, background: color, margin: `${my}px 0`, flexShrink: 0 }} />
);
const NumBadge = ({ n, color }) => (
  <div style={{ width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
    background: `${color}15`, border: `1.5px solid ${color}50`,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 14, fontWeight: 800, color, fontFamily: mono }}>
    {n}
  </div>
);
const Card = ({ children, accent, style = {} }) => (
  <div style={{ background: colors.surface, borderRadius: 10,
    border: `1px solid ${accent ? `${accent}30` : colors.surfaceLight}`,
    ...(accent ? { borderLeft: `3px solid ${accent}` } : {}),
    padding: '12px 16px', ...style }}>
    {children}
  </div>
);
const StatCard = ({ n, label, color, sub }) => (
  <div style={{ flex: 1, background: colors.surface, border: `1px solid ${color}30`,
    borderRadius: 10, padding: '16px 18px', textAlign: 'center' }}>
    <T.StatLg color={color}>{n}</T.StatLg>
    <T.Body color={colors.textMuted} style={{ marginTop: 4, marginBottom: 0, textAlign: 'center', fontSize: 13 }}>{label}</T.Body>
    {sub && <T.Cap color={colors.textDim} style={{ marginTop: 2 }}>{sub}</T.Cap>}
  </div>
);

// ─── Slide template ───────────────────────────────────────────────────────────
function SlideTemplate({ slideNumber, c }) {
  return (
    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0,
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '0 56px', height: 36,
      borderTop: `1px solid ${c.surfaceLight}`,
      background: `${c.bg}ee` }}>
      <FlexaLogo height={14} />
      <div style={{ display: 'flex', gap: 10, alignItems: 'center',
        fontFamily: mono, fontSize: 10, color: c.textDim, letterSpacing: '0.07em' }}>
        <span>TEB FORUM · VIENNA 2026</span>
        <span style={{ color: colors.primary }}>{slideNumber} / {TOTAL}</span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
export default function PresentationEnergyBridge() {
  const [lightMode, setLightMode] = useState(false);

  const lightOverrides = { bg: '#f8f5f2', bgAlt: '#f0ece5', surface: '#eeebe6', surfaceLight: '#dedad4', text: '#111111', textMuted: '#444444', textDim: '#666666' };
  const c = lightMode ? { ...colors, ...lightOverrides } : colors;

  const spectacleTheme = {
    colors: { primary: c.text, secondary: c.textMuted, tertiary: colors.primary },
    fonts: { header: font, text: font },
  };

  useEffect(() => {
    document.body.style.background = c.bg;
  }, [lightMode]);

  // Press 'L' anywhere to toggle light/dark
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'l' || e.key === 'L') setLightMode(m => !m);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const toggleBtn = createPortal(
    <button
      onClick={() => setLightMode(l => !l)}
      style={{
        position: 'fixed', bottom: 20, right: 20, zIndex: 99999,
        background: lightMode ? '#1a1a1a' : '#ffffff',
        color: lightMode ? '#ffffff' : '#111111',
        border: `1.5px solid ${lightMode ? '#444' : '#ddd'}`,
        borderRadius: 8, padding: '7px 14px',
        fontSize: 11, fontWeight: 700,
        fontFamily: '"Instrument Sans", Inter, sans-serif',
        cursor: 'pointer', letterSpacing: '0.06em',
        display: 'flex', alignItems: 'center', gap: 6,
        boxShadow: '0 2px 12px rgba(0,0,0,0.3)',
      }}
    >
      {lightMode ? '🌙 Dark' : '☀️ Light'} <span style={{ opacity: 0.5, fontSize: 9 }}>[ L ]</span>
    </button>,
    document.body
  );

  return (
    <>
      {toggleBtn}
    <Deck theme={spectacleTheme} template={({ slideNumber }) => <SlideTemplate slideNumber={slideNumber} c={c} />}>

      {/* ════════════════════════════════════════════════════
          1 · TITLE
      ════════════════════════════════════════════════════ */}
      <Slide backgroundColor={c.bg} padding="0">
        <div style={{ position: 'relative', width: '100%', height: '100%',
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
          alignItems: 'center', textAlign: 'center' }}>

          <GridBackground opacity={0.06} />

          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
            background: `radial-gradient(ellipse 75% 65% at 50% 45%, ${c.surface}cc 0%, transparent 80%)` }} />

          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2,
            background: `linear-gradient(90deg, transparent, ${colors.primary}, transparent)` }} />
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 1,
            background: `linear-gradient(90deg, transparent, ${c.surfaceLight}, transparent)` }} />

          {/* Left column — talk info */}
          <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: 64, maxWidth: 960 }}>
            <Col gap={28} style={{ flex: 1, alignItems: 'flex-start', textAlign: 'left' }}>
              <FlexaLogo height={52} />

              <div>
                <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase',
                  color: colors.primary, fontFamily: mono, marginBottom: 16 }}>
                  TEB Forum · Vienna 2026
                </div>
                <div style={{ fontSize: 48, fontWeight: 800, lineHeight: 1.1, color: c.text, fontFamily: font }}>
                  Residential VPP
                </div>
                <div style={{ fontSize: 24, fontWeight: 400, lineHeight: 1.35, color: c.textMuted, fontFamily: font, marginTop: 10 }}>
                  Turning Home Energy<br />into a Traded Asset
                </div>
              </div>

              <div style={{ width: '100%', height: 1, background: `linear-gradient(90deg, ${colors.primary}60, transparent)` }} />

              {/* Speaker block */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <img
                  src="/ana-photo.jpg"
                  alt="Ana Garcia"
                  style={{ width: 52, height: 52, borderRadius: '50%',
                    border: `2px solid ${colors.primary}`,
                    objectFit: 'cover', flexShrink: 0 }}
                  onError={e => { e.target.style.display = 'none'; }}
                />
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: c.text, fontFamily: font }}>Ana Garcia</div>
                  <div style={{ fontSize: 13, color: c.textDim, fontFamily: font, marginTop: 2 }}>Product Manager · Flexa</div>
                </div>
              </div>
            </Col>

            {/* Right column — large decorative logo */}
            <div style={{ flexShrink: 0, opacity: 0.06, pointerEvents: 'none' }}>
              <FlexaLogo height={220} />
            </div>
          </div>
        </div>
        <Notes>Good [morning/afternoon]. I'm Ana, Product Manager at Flexa — we're the virtual power plant built by Enpal and Entrix. In the next 15 minutes I want to make one argument: physical optimization of home energy assets is not enough. Market participation is where the real value is — and almost nobody is doing it at residential scale. We are. Let me show you why that matters.</Notes>
      </Slide>

      {/* ════════════════════════════════════════════════════
          2 · THE PROVOCATION
      ════════════════════════════════════════════════════ */}
      <Slide backgroundColor={c.bg} padding="0">
        <div style={{ position: 'relative', width: '100%', height: '100%',
          display: 'flex', alignItems: 'center' }}>

          {/* Ambient glow */}
          <div style={{ position: 'absolute', top: '30%', left: '8%', width: 500, height: 300,
            background: `radial-gradient(ellipse at center, ${colors.primary}15 0%, transparent 70%)`,
            pointerEvents: 'none', filter: 'blur(40px)' }} />

          {/* LEFT — text */}
          <Col gap={0} style={{ position: 'relative', zIndex: 1, padding: '0 56px 0 80px', flex: 1.1 }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase',
              color: colors.primary, fontFamily: mono, marginBottom: 28 }}>
              The opportunity nobody is capturing
            </div>

            <div style={{ fontSize: 36, fontWeight: 300, lineHeight: 1.25, color: c.textDim, fontFamily: font, marginBottom: 4 }}>
              Every home with solar, a battery, or an EV
            </div>
            <div style={{ fontSize: 44, fontWeight: 800, lineHeight: 1.2, color: c.text, fontFamily: font, marginBottom: 4 }}>
              is sitting on untapped energy market value.
            </div>
            <div style={{ fontSize: 44, fontWeight: 800, lineHeight: 1.2, color: colors.primary, fontFamily: font }}>
              The industry is solving the wrong problem.
            </div>

            <div style={{ width: 64, height: 3, borderRadius: 2, background: colors.primary, margin: '28px 0' }} />

            <Row gap={0} style={{ alignItems: 'stretch' }}>
              {[
                { label: 'What the industry does', value: 'Optimise locally', color: c.textDim,
                  desc: 'Peak shaving. Self-consumption. Smart charging schedules.' },
                { label: 'What the market offers', value: 'Trade at scale', color: colors.primary,
                  desc: 'Day-ahead, intraday, and ancillary services — stacked.' },
                { label: 'The gap', value: 'Billions in value', color: colors.accent,
                  desc: 'Left on the table every single day across Europe.' },
              ].map((item, i) => (
                <div key={item.label} style={{ flex: 1, paddingRight: 24,
                  borderLeft: i > 0 ? `1px solid ${c.surfaceLight}` : 'none',
                  paddingLeft: i > 0 ? 24 : 0 }}>
                  <T.Label color={item.color}>{item.label}</T.Label>
                  <div style={{ fontSize: 18, fontWeight: 700, color: item.color, fontFamily: font, marginBottom: 6 }}>{item.value}</div>
                  <T.Cap color={c.textDim}>{item.desc}</T.Cap>
                </div>
              ))}
            </Row>
          </Col>

          {/* Divider */}
          <div style={{ width: 1, alignSelf: 'stretch', background: c.surfaceLight, flexShrink: 0, margin: '40px 0' }} />

          {/* RIGHT — Animated stats */}
          <div style={{ flex: 0.9, minWidth: 0, padding: '40px 56px 40px 40px',
            display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 14 }}>
            <T.Label color={c.textDim}>Germany alone — the scale already exists</T.Label>
            <Row gap={12}>
              <AnimatedStat target="100+" label="GW installed solar PV" color={colors.primary} delay={0} duration={1200} />
              <AnimatedStat target="3.3M" label="Home batteries installed" color={colors.secondary} delay={300} duration={1000} />
            </Row>
            <Row gap={12}>
              <AnimatedStat target="1.4M+" label="Electric vehicles on road" color={colors.primary} delay={600} duration={1100} />
              <AnimatedStat target="14M+" label="Flexibility assets by 2030" color={colors.secondary} delay={900} duration={1000} />
            </Row>
            <T.Cap color={c.textDim}>Source: E.ON, PV Magazine</T.Cap>
          </div>

        </div>
        <Notes>Read the three lines slowly — let each one land. Then gesture to the right: "This is what the standard approach looks like — passive devices, managed locally." Then walk the three pillars. The animation reinforces the point without you having to say it.</Notes>
      </Slide>


      {/* ════════════════════════════════════════════════════
          4 · THE FLOOR VS THE CEILING
      ════════════════════════════════════════════════════ */}
      <Slide backgroundColor={c.bg} padding="0">
        <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex' }}>

          {/* ── LEFT — labels ── */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center',
            padding: '48px 40px 48px 56px', position: 'relative', overflow: 'hidden' }}>

            <div style={{ position: 'absolute', bottom: -20, left: -10, fontSize: 160, fontWeight: 900,
              fontFamily: font, color: c.textDim, opacity: 0.03, lineHeight: 1, userSelect: 'none', pointerEvents: 'none' }}>
              FLOOR
            </div>

            <T.Label color={c.textDim}>Where everyone stops</T.Label>
            <div style={{ fontSize: 44, fontWeight: 900, color: c.textDim, fontFamily: font, lineHeight: 1, marginBottom: 16 }}>
              The Floor.
            </div>
            <T.Body color={c.textDim} style={{ marginBottom: 0 }}>
              Optimise locally. Match solar to demand. Shift peaks. Most VPP players stop here.
            </T.Body>

            <div style={{ height: 1, background: `linear-gradient(90deg, ${c.surfaceLight}, transparent)`, margin: '28px 0' }} />

            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', bottom: -20, left: -10, fontSize: 160, fontWeight: 900,
                fontFamily: font, color: colors.primary, opacity: 0.05, lineHeight: 1, userSelect: 'none', pointerEvents: 'none' }}>
                CEILING
              </div>
              <T.Label color={colors.primary}>Where Flexa operates</T.Label>
              <div style={{ fontSize: 44, fontWeight: 900, color: colors.primary, fontFamily: font,
                lineHeight: 1, marginBottom: 16, textShadow: `0 0 30px ${colors.primary}25` }}>
                The Ceiling.
              </div>
              {[
                { title: 'Day-ahead (EPEX)', desc: 'Bid aggregated capacity 24h out. Charge at negative prices, discharge at peak.', color: colors.primary },
                { title: 'Intraday continuous', desc: 'React to real-time imbalances. 15-min granularity. Higher prices.', color: colors.secondary },
                { title: 'Ancillary services', desc: 'Prequalifying for FCR/aFRR — the fastest-paying grid services in Europe.', color: c.textDim },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 10 }}>
                  <div style={{ width: 3, flexShrink: 0, alignSelf: 'stretch', borderRadius: 2,
                    background: item.color, marginTop: 2, opacity: item.color === c.textDim ? 0.4 : 0.7 }} />
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: item.color === c.textDim ? c.textMuted : item.color,
                      fontFamily: font, marginBottom: 2 }}>
                      {item.title}
                      {item.color === c.textDim && <span style={{ fontSize: 10, fontWeight: 400, color: c.textDim, marginLeft: 6 }}>(in preparation)</span>}
                    </div>
                    <T.Cap color={c.textDim}>{item.desc}</T.Cap>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── CENTRE DIVIDER ── */}
          <div style={{ width: 1, alignSelf: 'stretch', background: c.surfaceLight, flexShrink: 0, margin: '40px 0' }} />

          {/* ── RIGHT — chart ── */}
          <div style={{ flex: 1.4, display: 'flex', flexDirection: 'column', justifyContent: 'center',
            padding: '48px 56px 48px 40px', position: 'relative' }}>
            <div style={{ position: 'absolute', top: '20%', right: 0, width: 300, height: 300,
              background: `radial-gradient(ellipse at center, ${colors.primary}12 0%, transparent 70%)`,
              filter: 'blur(50px)', pointerEvents: 'none' }} />
            <T.Label color={c.textDim} style={{ marginBottom: 16 }}>Energy production vs demand — and what to do about it</T.Label>
            <EnergySeasonalChart lightMode={lightMode} />
          </div>

        </div>
        <Notes>Let the split breathe. Left = grey, muted, dim — the status quo. Right = orange, bright, alive — the opportunity. Walk left to right. The punchline is the bottom-right callout: "no one else is doing this at residential scale." That's the moat.</Notes>
      </Slide>

      {/* ════════════════════════════════════════════════════
          4 · HOW FLEXA DOES IT — ARCHITECTURE
      ════════════════════════════════════════════════════ */}
      <Slide backgroundColor={c.bg} padding="0">
        <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>

          {/* Header */}
          <div style={{ padding: '28px 56px 0', flexShrink: 0, zIndex: 10 }}>
            <T.Label>How Flexa does it</T.Label>
            <div style={{ fontSize: 28, fontWeight: 800, color: c.text, fontFamily: font, lineHeight: 1.2 }}>
              From market signal to{' '}
              <span style={{ color: colors.primary }}>200,000 home batteries</span>
              {' '}— in under 200ms.
            </div>

            {/* Four speed callout chips */}
            <Row gap={10} style={{ marginTop: 14 }}>
              {[
                { n: '140 ms', label: 'Battery response time', color: colors.primary },
                { n: '< 30 sec', label: 'FCR compliance window', color: colors.secondary },
                { n: '4,000×', label: 'Faster than a gas turbine', color: colors.secondary },
                { n: '€8–12B', label: 'European ancillary services TAM / yr', color: c.textDim },
              ].map(s => (
                <div key={s.label} style={{ background: c.surface, border: `1px solid ${s.color}25`,
                  borderRadius: 8, padding: '8px 14px', display: 'flex', gap: 10, alignItems: 'center' }}>
                  <div style={{ fontSize: 16, fontWeight: 800, color: s.color, fontFamily: mono }}>{s.n}</div>
                  <T.Cap color={c.textDim} style={{ margin: 0 }}>{s.label}</T.Cap>
                </div>
              ))}
            </Row>
          </div>

          {/* Full-width architecture diagram */}
          <div style={{ flex: 1, minHeight: 0, marginTop: 16 }}>
            <VPPArchitecture />
          </div>

          <T.Cap color={c.textDim} style={{ padding: '6px 56px 32px', flexShrink: 0 }}>
            Sources: ENTSO-E FCR Technical Requirements 2024 · Bundesnetzagentur Monitoring Report 2024
          </T.Cap>
        </div>
        <Notes>Walk the architecture left to right: energy market → Entrix trading desk → Flexa platform (Kubernetes, Kafka) → EMQX MQTT → individual home IoT hub → battery. The four chips at the top are the business case in numbers. 140ms isn't a marketing claim — it's a physical property of battery chemistry vs combustion turbines. That's why batteries command a premium in FCR.</Notes>
      </Slide>

      {/* ════════════════════════════════════════════════════
          5 · SEE IT HAPPEN — DEMAND RESPONSE DEMO
      ════════════════════════════════════════════════════ */}
      <Slide backgroundColor={c.bg} padding={SLIDE_PAD}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <Row gap={24} style={{ alignItems: 'flex-start', flexShrink: 0 }}>
            <Col flex={1} gap={2}>
              <T.Label>Market participation in practice</T.Label>
              <T.Title color={colors.primary}>A frequency event. 200,000 homes respond.</T.Title>
            </Col>
            <T.Body color={c.textDim} style={{ margin: 0, textAlign: 'right', fontSize: 13, paddingTop: 18, flex: 1 }}>
              Generator trips → frequency drops →{' '}
              <T.Em color={colors.primary}>distributed fleet responds in milliseconds</T.Em>
            </T.Body>
          </Row>
          <Rule color={c.surfaceLight} my={8} />

          <div style={{ flex: 1, minHeight: 0 }}>
            <DemandResponseDemo width={1238} height={490} />
          </div>

          <div style={{ flexShrink: 0, display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
            <T.Cap>Same hardware. Different software. Completely different outcome.</T.Cap>
            <T.Cap color={colors.primary}>Flexa · Enpal fleet — Germany · Live simulation</T.Cap>
          </div>
        </div>
        <Notes>Let the demo run — don't talk over it. Point at the device grid responding in waves as frequency recovers. Then: "Same hardware as anyone else. The difference is the software stack — and the market access behind it."</Notes>
      </Slide>

      {/* ════════════════════════════════════════════════════
          6 · THE PROOF — SCALE + REVENUE
      ════════════════════════════════════════════════════ */}
      <Slide backgroundColor={c.bg} padding={SLIDE_PAD}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <T.Label color={colors.primary}>Where we stand — 2026</T.Label>
          <T.Title style={{ marginBottom: 4 }}>Germany's largest residential VPP.</T.Title>
          <Rule color={c.surfaceLight} />

          <Row gap={28} style={{ flex: 1, minHeight: 0 }}>

            {/* ── LEFT — fleet stats ── */}
            <Col flex={1} gap={12} style={{ minWidth: 0, justifyContent: 'center' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {[
                  { n: '100K+',  label: 'Enrolled homes',        sub: '2026 projection',   color: colors.primary },
                  { n: '~1 GW',  label: 'Dispatchable capacity', sub: 'Batteries + EV',    color: colors.secondary },
                  { n: '~2 GWh', label: 'Usable storage',        sub: 'Across the fleet',  color: colors.accent },
                  { n: '3K+/mo', label: 'New sites onboarding',  sub: 'Per month',         color: '#a78bfa' },
                ].map(s => (
                  <div key={s.label} style={{
                    background: c.surface,
                    border: `1px solid ${s.color}28`,
                    borderRadius: 10,
                    padding: '16px 18px',
                    position: 'relative',
                    overflow: 'hidden',
                  }}>
                    {/* subtle glow top-right */}
                    <div style={{ position: 'absolute', top: 0, right: 0, width: 80, height: 80,
                      background: `radial-gradient(ellipse at top right, ${s.color}18 0%, transparent 70%)`,
                      pointerEvents: 'none' }} />
                    <div style={{ fontSize: 30, fontWeight: 900, color: s.color, fontFamily: mono, lineHeight: 1 }}>{s.n}</div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: c.text, fontFamily: font, marginTop: 6 }}>{s.label}</div>
                    <div style={{ fontSize: 10, color: c.textDim, fontFamily: font, marginTop: 2 }}>{s.sub}</div>
                  </div>
                ))}
              </div>
              <div style={{ padding: '10px 14px', borderRadius: 8,
                background: `${colors.primary}08`, border: `1px solid ${colors.primary}18` }}>
                <T.Body color={c.textMuted} style={{ margin: 0, fontStyle: 'italic', fontSize: 12 }}>
                  1 GW of dispatchable capacity responding in 140 ms — the equivalent of a large power station, built entirely from home batteries and EVs.
                </T.Body>
              </div>
            </Col>

            <div style={{ width: 1, background: c.surfaceLight, flexShrink: 0, margin: '4px 0' }} />

            {/* ── RIGHT — markets + regulations ── */}
            <Col flex={1.1} gap={20} style={{ minWidth: 0, justifyContent: 'center' }}>

              {/* Markets */}
              <div>
                <T.Label color={c.textDim} style={{ marginBottom: 8 }}>Markets — live + roadmap</T.Label>
                <Col gap={7}>
                  {[
                    { market: 'Day-Ahead Energy (EPEX)', timescale: 'D-1 hourly',    value: '€20–80/MWh',    color: colors.primary,   live: true  },
                    { market: 'Intraday Continuous',     timescale: 'D-0 real-time',  value: '€15–200+/MWh', color: colors.secondary, live: true  },
                    { market: 'Ancillary services',      timescale: 'In preparation', value: '€15/MW/hr',    color: c.textDim,   live: false },
                  ].map(item => (
                    <div key={item.market} style={{
                      background: item.live ? c.surface : `${c.surface}60`,
                      border: item.live ? `1px solid ${item.color}30` : `1px dashed ${item.color}20`,
                      borderRadius: 8, padding: '10px 14px',
                      display: 'flex', alignItems: 'center', gap: 12,
                      opacity: item.live ? 1 : 0.6,
                    }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 13, fontWeight: 700, color: item.color, fontFamily: font }}>{item.market}</div>
                        <div style={{ fontSize: 10, color: c.textDim, fontFamily: mono, marginTop: 2 }}>{item.timescale}</div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                        {item.live && (
                          <div style={{ background: `${colors.secondary}15`, border: `1px solid ${colors.secondary}35`,
                            borderRadius: 4, padding: '2px 7px', display: 'flex', alignItems: 'center', gap: 4 }}>
                            <div style={{ width: 5, height: 5, borderRadius: '50%', background: colors.secondary }} />
                            <span style={{ fontSize: 8, fontWeight: 800, color: colors.secondary, fontFamily: mono, letterSpacing: 1 }}>LIVE</span>
                          </div>
                        )}
                        <div style={{ background: `${item.color}10`, border: `1px solid ${item.color}22`,
                          borderRadius: 6, padding: '3px 9px' }}>
                          <span style={{ fontSize: 11, fontWeight: 700, color: item.color, fontFamily: mono }}>{item.value}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                  <T.Cap color={c.textDim} style={{ marginTop: 2 }}>Indicative — EPEX SPOT, BNetzA 2024.</T.Cap>
                </Col>
              </div>

              {/* Divider */}
              <div style={{ height: 1, background: c.surfaceLight }} />

              {/* Regulatory tailwinds */}
              <div>
                <T.Label color={c.textDim} style={{ marginBottom: 8 }}>Regulatory tailwinds</T.Label>
                <Col gap={7}>
                  {[
                    { title: 'Pauschaloption & grid fee exemption', desc: 'VPP participation exempt from grid fees — direct cost advantage for every enrolled customer.', color: colors.primary },
                    { title: 'End of EEG feed-in tariff', desc: 'As subsidies expire, VPP becomes the essential value driver for new PV & battery sales.', color: colors.secondary },
                    { title: 'Shaping further regulation', desc: 'Actively influencing grid fee reform and Kraftwerksstrategie.', color: c.textMuted },
                  ].map(item => (
                    <div key={item.title} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                      <div style={{ width: 3, borderRadius: 2, flexShrink: 0, alignSelf: 'stretch',
                        background: item.color, opacity: item.color === c.textMuted ? 0.35 : 0.65, marginTop: 2 }} />
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 700, color: item.color === c.textMuted ? c.textDim : item.color,
                          fontFamily: font, marginBottom: 2 }}>{item.title}</div>
                        <T.Cap color={c.textDim} style={{ marginBottom: 0 }}>{item.desc}</T.Cap>
                      </div>
                    </div>
                  ))}
                </Col>
              </div>

            </Col>
          </Row>
        </div>
        <Notes>Left = the four numbers that prove scale. Right top = markets we're live in today, right bottom = why the regulatory window is opening now. The EEG expiry + grid fee exemption is the TAM unlock. Close with: "the market is being handed to us — the question is who can capture it at scale. We already are."</Notes>
      </Slide>

      {/* ════════════════════════════════════════════════════
          13 · CLOSE
      ════════════════════════════════════════════════════ */}
      <Slide backgroundColor={c.bg} padding="0">
        <div style={{ position: 'relative', width: '100%', height: '100%',
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
          alignItems: 'center', textAlign: 'center' }}>

          <ThankYouBackground width={1366} height={768} />

          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
            background: `radial-gradient(ellipse 70% 60% at 50% 50%, ${c.bg}aa 0%, ${c.bg}dd 100%)` }} />

          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 2,
            background: `linear-gradient(90deg, transparent, ${colors.primary}, transparent)` }} />

          <Col gap={24} style={{ alignItems: 'center', maxWidth: 900, position: 'relative', zIndex: 1 }}>
            <FlexaLogo height={40} />

            <div style={{ width: 60, height: 2, borderRadius: 1, background: `${colors.primary}50`, margin: '4px 0' }} />

            <T.Statement size={32} color={c.textMuted}>
              Every home battery in Germany
            </T.Statement>
            <T.Statement size={32} color={c.text}>
              is a stranded asset,
            </T.Statement>
            <T.Statement size={32} color={colors.primary}>
              unless it's on the market. Ours are.
            </T.Statement>

            <div style={{ width: 60, height: 2, borderRadius: 1, background: c.surfaceLight }} />

            <div style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: c.text, fontFamily: font }}>Ana Garcia</div>
                <T.Cap color={c.textDim} style={{ marginTop: 2 }}>Product Manager · Flexa</T.Cap>
              </div>
              <div style={{ width: 1, height: 14, background: c.surfaceLight }} />
              <T.Cap>flexa.energy</T.Cap>
              <div style={{ width: 1, height: 14, background: c.surfaceLight }} />
              <T.Cap>TEB Forum Vienna 2026</T.Cap>
            </div>

            <div style={{ marginTop: 8, textAlign: 'center' }}>
              <T.Cap color={c.textDim} style={{ fontSize: 9, opacity: 0.6 }}>
                Some slide components adapted from{' '}
                <a href="https://whatisavpp.com/slides/?slideIndex=1&stepIndex=0"
                  style={{ color: c.textDim, textDecoration: 'underline', opacity: 0.8 }}
                  target="_blank" rel="noopener noreferrer">
                  whatisavpp.com
                </a>
              </T.Cap>
            </div>
          </Col>
        </div>
        <Notes>One clean ending. The closing line echoes the opening provocation — it's the same argument, now proven. Don't add anything. Let it land. Stay on screen for questions.</Notes>
      </Slide>

    </Deck>
    </>
  );
}

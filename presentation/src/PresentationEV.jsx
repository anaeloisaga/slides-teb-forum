import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Deck, Slide, Notes } from 'spectacle';
import '@fontsource/nunito/800.css';
import '@fontsource/nunito/900.css';
import RenewableGrowthChart from './components/RenewableGrowthChart';
import VPPArchitecture from './components/VPPArchitecture';
import ResponseTimeline from './components/ResponseTimeline';
import ThankYouBackground from './components/ThankYouBackground';
import GridFlowDemo from './components/GridFlowDemo';
import GridBackground from './components/GridBackground';

// ─── Flexa brand colors ───────────────────────────────────────────────────────
const brandColors = {
  bg:           '#000000',
  bgAlt:        '#0a0a0a',
  surface:      '#111111',
  surfaceLight: '#1e1e1e',
  primary:      '#FF8C00',   // Flexa orange
  secondary:    '#0B6E4F',   // Flexa green
  accent:       '#FF8C00',
  accentGreen:  '#0B6E4F',
  cream:        '#FCF9ED',
  danger:       '#ef4444',
  success:      '#0B6E4F',
  text:         '#FFFFFF',
  textMuted:    '#CCCCCC',
  textDim:      '#888888',
};

const lightOverrides = {
  bg: '#f8f5f2', bgAlt: '#f0ece5', surface: '#eeebe6', surfaceLight: '#dedad4',
  text: '#111111', textMuted: '#444444', textDim: '#666666',
};

// ─── Flexa logo ───────────────────────────────────────────────────────────────
const FlexaLogo = ({ height = 28 }) => (
  <img src="/flexa-logo.png" alt="Flexa" style={{ height, width: 'auto', display: 'block' }} />
);

// ─── Constants ────────────────────────────────────────────────────────────────
const SLIDE_PAD = '40px 56px';
const font = '"Instrument Sans", Inter, system-ui, sans-serif';
const mono = '"JetBrains Mono", monospace';

// ─── Type scale (theme-aware) ─────────────────────────────────────────────────
const makeT = (c) => ({
  Title: ({ children, color = c.primary }) => (
    <h2 style={{ fontSize: 30, fontWeight: 800, lineHeight: 1.2, color, margin: '0 0 4px', fontFamily: font }}>
      {children}
    </h2>
  ),
  Label: ({ children, color = c.textDim }) => (
    <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color, fontFamily: mono, marginBottom: 4 }}>
      {children}
    </div>
  ),
  Lead: ({ children, color = c.textMuted, style = {} }) => (
    <p style={{ fontSize: 16, lineHeight: 1.6, color, margin: '0 0 12px', fontFamily: font, ...style }}>
      {children}
    </p>
  ),
  Body: ({ children, color = c.textMuted, style = {} }) => (
    <p style={{ fontSize: 14, lineHeight: 1.6, color, margin: '0 0 8px', fontFamily: font, ...style }}>
      {children}
    </p>
  ),
  Cap: ({ children, color = c.textDim, style = {} }) => (
    <p style={{ fontSize: 12, lineHeight: 1.5, color, margin: 0, fontFamily: font, ...style }}>
      {children}
    </p>
  ),
  Em: ({ children, color = c.primary }) => (
    <span style={{ color, fontWeight: 600 }}>{children}</span>
  ),
  StatMd: ({ children, color = c.primary }) => (
    <div style={{ fontSize: 24, fontWeight: 700, fontFamily: font, color, lineHeight: 1.2 }}>
      {children}
    </div>
  ),
});

// ─── Layout helpers ───────────────────────────────────────────────────────────
const Row = ({ children, gap = 20, style = {} }) => (
  <div style={{ display: 'flex', gap, ...style }}>{children}</div>
);
const Col = ({ children, flex = 1, gap = 10, style = {} }) => (
  <div style={{ display: 'flex', flexDirection: 'column', flex, gap, ...style }}>{children}</div>
);
const Rule = ({ c, my = 12 }) => (
  <div style={{ height: 1, background: c.surfaceLight, margin: `${my}px 0`, flexShrink: 0 }} />
);
const AccentBar = ({ color }) => (
  <div style={{ width: 3, borderRadius: 2, alignSelf: 'stretch', background: color, flexShrink: 0, opacity: 0.7 }} />
);

const makeStatCard = (c) => ({ n, label, color, sub }) => (
  <div style={{ flex: 1, background: c.surface, border: `1px solid ${color}30`, borderRadius: 10, padding: '16px 18px', textAlign: 'center' }}>
    <div style={{ fontSize: 34, fontWeight: 800, fontFamily: font, color, lineHeight: 1.1 }}>{n}</div>
    <div style={{ fontSize: 13, lineHeight: 1.5, color: c.textMuted, marginTop: 4, textAlign: 'center', fontFamily: font }}>{label}</div>
    {sub && <div style={{ fontSize: 11, color: c.textDim, marginTop: 2, fontFamily: font }}>{sub}</div>}
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
export default function PresentationEV() {
  const [lightMode, setLightMode] = useState(false);
  const c = lightMode ? { ...brandColors, ...lightOverrides } : brandColors;
  const T = makeT(c);
  const StatCard = makeStatCard(c);

  const slideTemplate = ({ slideNumber, numberOfSlides }) => (
    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0,
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '0 56px', height: 36,
      borderTop: `1px solid ${c.surfaceLight}`,
      background: `${c.bg}ee` }}>
      <FlexaLogo height={14} />
      <div style={{ display: 'flex', gap: 10, alignItems: 'center',
        fontFamily: mono, fontSize: 10, color: c.textDim, letterSpacing: '0.07em' }}>
        {/* TODO: replace with your event name */}
        <span>[EVENT NAME] · 2026</span>
        <span style={{ color: brandColors.primary }}>{slideNumber} / {numberOfSlides}</span>
      </div>
    </div>
  );

  useEffect(() => { document.body.style.background = c.bg; }, [lightMode]);
  useEffect(() => {
    const handler = (e) => { if (e.key === 'l' || e.key === 'L') setLightMode(m => !m); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const toggleBtn = createPortal(
    <button onClick={() => setLightMode(l => !l)} style={{
      position: 'fixed', bottom: 20, right: 20, zIndex: 99999,
      background: lightMode ? '#1a1a1a' : '#ffffff',
      color: lightMode ? '#ffffff' : '#111111',
      border: `1.5px solid ${lightMode ? '#444' : '#ddd'}`,
      borderRadius: 8, padding: '7px 14px', fontSize: 11, fontWeight: 700,
      fontFamily: font, cursor: 'pointer', letterSpacing: '0.06em',
      display: 'flex', alignItems: 'center', gap: 6,
      boxShadow: '0 2px 12px rgba(0,0,0,0.3)',
    }}>
      {lightMode ? '🌙 Dark' : '☀️ Light'} <span style={{ opacity: 0.5, fontSize: 9 }}>[ L ]</span>
    </button>,
    document.body
  );

  const spectacleTheme = {
    colors: { primary: c.text, secondary: c.textMuted, tertiary: brandColors.primary },
    fonts: { header: font, text: font },
  };

  return (
    <>
      {toggleBtn}
    <Deck theme={spectacleTheme} template={slideTemplate}>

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

          {/* Orange top accent line */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2,
            background: `linear-gradient(90deg, transparent, ${brandColors.primary}, transparent)` }} />
          <div style={{ position: 'absolute', bottom: 36, left: 0, right: 0, height: 1,
            background: `linear-gradient(90deg, transparent, ${c.surfaceLight}, transparent)` }} />

          <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: 64, maxWidth: 960 }}>
            <Col gap={28} style={{ flex: 1, alignItems: 'flex-start', textAlign: 'left' }}>
              <FlexaLogo height={52} />

              <div>
                {/* TODO: replace with your event name */}
                <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase',
                  color: brandColors.primary, fontFamily: mono, marginBottom: 16 }}>
                  [Event Name] · 2026
                </div>
                <div style={{ fontSize: 44, fontWeight: 800, lineHeight: 1.1, color: c.text, fontFamily: font }}>
                  Smart Charging &amp; the Virtual Power Plant
                </div>
                <div style={{ fontSize: 20, fontWeight: 400, lineHeight: 1.4, color: c.textMuted, fontFamily: font, marginTop: 10 }}>
                  How EVs Become Grid Assets —<br />From Smart Charging to V2G
                </div>
              </div>

              <div style={{ width: '100%', height: 1, background: `linear-gradient(90deg, ${brandColors.primary}60, transparent)` }} />

              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <img
                  src="/ana-photo.jpg"
                  alt="Ana Garcia"
                  style={{ width: 52, height: 52, borderRadius: '50%',
                    border: `2px solid ${brandColors.primary}`,
                    objectFit: 'cover', flexShrink: 0 }}
                  onError={e => { e.target.style.display = 'none'; }}
                />
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: c.text, fontFamily: font }}>Ana Garcia</div>
                  <div style={{ fontSize: 13, color: c.textDim, fontFamily: font, marginTop: 2 }}>Product Manager · Flexa</div>
                </div>
              </div>
            </Col>

            {/* Ghost logo */}
            <div style={{ flexShrink: 0, opacity: 0.06, pointerEvents: 'none' }}>
              <FlexaLogo height={220} />
            </div>
          </div>
        </div>
        <Notes>
          Good morning/afternoon. I'm Ana, Product Manager at Flexa — the virtual power plant built by
          Enpal and Entrix. In the next 15 minutes I want to make one argument: EVs are not just cars.
          They are the largest distributed battery fleet ever assembled — and smart charging is the key
          to unlocking grid resilience and the energy transition.
        </Notes>
      </Slide>

      {/* ════════════════════════════════════════════════════
          2 · THE GRID IS CHANGING
      ════════════════════════════════════════════════════ */}
      <Slide backgroundColor={c.bg} padding={SLIDE_PAD}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <T.Label color={brandColors.danger}>The Grid Is Changing</T.Label>
          <T.Title color={brandColors.danger}>Built for a Different World</T.Title>
          <T.Lead>
            The electricity grid was engineered in the 1950s — a handful of large centralised generators
            pushing power one way to passive consumers. Now EVs, solar, and batteries are turning every
            home into a bidirectional energy node. The old assumptions are breaking.
          </T.Lead>

          <div style={{ flex: 1, display: 'flex', alignItems: 'center', marginTop: 8 }}>
            <GridFlowDemo width="100%" />
          </div>

          <Row gap={12} style={{ marginTop: 12 }}>
            {[
              { label: 'Old grid', desc: 'Few large generators → one-way flow → passive homes', color: c.textDim },
              { label: 'New grid', desc: 'Millions of prosumers ↔ bidirectional ↔ EVs as mobile storage', color: brandColors.primary },
            ].map(item => (
              <div key={item.label} style={{ flex: 1, background: c.surface,
                border: `1px solid ${item.color}25`, borderLeft: `3px solid ${item.color}`,
                borderRadius: 8, padding: '12px 16px' }}>
                <T.Label color={item.color}>{item.label}</T.Label>
                <T.Body color={c.textMuted} style={{ marginBottom: 0 }}>{item.desc}</T.Body>
              </div>
            ))}
          </Row>
        </div>
        <Notes>
          The grid was designed for one-way flow. EVs break that assumption in the best possible way —
          they are mobile batteries that spend 95% of their time parked and plugged in.
          The question is not whether EVs will change the grid. It's whether we manage that change
          intelligently through smart charging and V2G, or let it become a new source of instability.
        </Notes>
      </Slide>

      {/* ════════════════════════════════════════════════════
          3 · DUCK CURVE
      ════════════════════════════════════════════════════ */}
      <Slide backgroundColor={c.bg} padding="24px 40px">
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <T.Label color={brandColors.primary}>Renewable Revolution</T.Label>
          <T.Title>The Duck Curve — Why Flexibility Is Load-Bearing</T.Title>
          <T.Lead>
            Solar floods the grid at midday — prices collapse, sometimes go negative.
            At sunset, EVs come home and plug in simultaneously, spiking demand exactly when solar
            disappears. Without smart charging, EVs make the duck curve dramatically worse.
            With smart charging, they are the solution.
          </T.Lead>

          <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <RenewableGrowthChart width={720} height={320} />
          </div>

          <Row gap={10} style={{ marginTop: 8 }}>
            <StatCard n="50%+"   label="German electricity from renewables (2024)"  color={brandColors.primary} />
            <StatCard n="19 TWh" label="Clean energy curtailed in Germany (2023)"    color={brandColors.danger}  sub="Smart EV charging could absorb this surplus" />
            <StatCard n="17.6M"  label="EVs on European roads (2025)"                color={brandColors.secondary} sub="~500 GWh of mobile storage" />
          </Row>
        </div>
        <Notes>
          The duck curve is the central problem smart charging solves.
          Midday: too much solar → prices go negative → EVs should be charging, absorbing surplus.
          Evening: EVs plug in → demand spike exactly when solar disappears.
          Smart charging flips this. Uncontrolled charging amplifies it.
          17.6 million EVs = ~500 GWh of potential storage — more than all grid-scale batteries combined.
        </Notes>
      </Slide>

      {/* ════════════════════════════════════════════════════
          4 · EVS AS GRID ASSETS
      ════════════════════════════════════════════════════ */}
      <Slide backgroundColor={c.bg} padding={SLIDE_PAD}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <T.Label color={brandColors.primary}>The EV Opportunity</T.Label>
          <T.Title>EVs Are Not Just Cars — They Are Grid Assets</T.Title>
          <T.Lead>
            The average EV spends 95% of its time parked. A 60 kWh battery sitting idle in a garage
            is wasted grid infrastructure. Smart charging and V2G transform it into a flexible,
            dispatchable energy resource that earns revenue for its owner.
          </T.Lead>

          <Rule c={c} />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, flex: 1, marginTop: 4 }}>
            {[
              { icon: '🔋', title: 'Smart Charging',       color: brandColors.primary,   body: 'Shift charging to off-peak hours or when renewables are abundant. Lower grid load at peak and cut electricity costs for the driver.' },
              { icon: '⚡', title: 'Vehicle-to-Grid (V2G)', color: brandColors.secondary, body: 'Bidirectional charging: the EV exports stored energy back to the grid during peaks. Revenue flows to the owner; grid gets fast-response balancing.' },
              { icon: '🏠', title: 'Vehicle-to-Home (V2H)', color: brandColors.primary,   body: 'EV powers the home during outages or peak tariff hours. Pairs with rooftop solar for near self-sufficient households.' },
              { icon: '📊', title: 'Fleet Aggregation',    color: brandColors.secondary, body: 'A VPP aggregates thousands of EVs into a single dispatchable unit — large enough to participate in FCR and aFRR balancing markets.' },
            ].map(item => (
              <div key={item.title} style={{ background: c.surface, border: `1px solid ${item.color}25`,
                borderLeft: `3px solid ${item.color}`, borderRadius: 10, padding: '14px 18px',
                display: 'flex', flexDirection: 'column', gap: 4 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                  <span style={{ fontSize: 20 }}>{item.icon}</span>
                  <T.Label color={item.color}>{item.title}</T.Label>
                </div>
                <T.Body color={c.textMuted} style={{ marginBottom: 0 }}>{item.body}</T.Body>
              </div>
            ))}
          </div>

          <T.Cap color={c.textDim} style={{ marginTop: 10 }}>
            At scale, aggregating 100,000 EVs (avg. 60 kWh, 11 kW charger) ={' '}
            <span style={{ color: brandColors.primary, fontWeight: 600 }}>1.1 GW of flexible capacity</span>
            {' '}— comparable to a mid-sized gas peaker, but responding in milliseconds.
          </T.Cap>
        </div>
        <Notes>
          This is the core insight: EVs are not a grid problem, they are a grid solution — if managed correctly.
          95% parked time means 95% of the time they can be controlled.
          Smart charging (one-way) is the entry point. V2G (bidirectional) is the full unlock.
          100,000 EVs = 1.1 GW. That's the size of a major power plant.
        </Notes>
      </Slide>

      {/* ════════════════════════════════════════════════════
          5 · VPP ARCHITECTURE
      ════════════════════════════════════════════════════ */}
      <Slide backgroundColor={c.bg} padding="0">
        <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '28px 56px 0', flexShrink: 0, zIndex: 10 }}>
            <T.Label>System Architecture</T.Label>
            <div style={{ fontSize: 28, fontWeight: 800, color: c.text, fontFamily: font, lineHeight: 1.2 }}>
              From market signal to{' '}
              <span style={{ color: brandColors.primary }}>EV charge command</span>
              {' '}— in under 200ms.
            </div>
            <Row gap={10} style={{ marginTop: 14 }}>
              {[
                { n: '< 1 s',  label: 'EV fleet ramp via smart charging',    color: brandColors.primary },
                { n: '< 30 s', label: 'FCR compliance window (ENTSO-E)',      color: brandColors.secondary },
                { n: '4,000×', label: 'Faster than a gas turbine cold-start', color: brandColors.secondary },
                { n: '€8–12B', label: 'EU ancillary services TAM / yr',       color: c.textDim },
              ].map(s => (
                <div key={s.label} style={{ background: c.surface, border: `1px solid ${s.color}25`,
                  borderRadius: 8, padding: '8px 14px', display: 'flex', gap: 10, alignItems: 'center' }}>
                  <div style={{ fontSize: 16, fontWeight: 800, color: s.color, fontFamily: mono }}>{s.n}</div>
                  <T.Cap color={c.textDim} style={{ margin: 0 }}>{s.label}</T.Cap>
                </div>
              ))}
            </Row>
          </div>
          <div style={{ flex: 1, minHeight: 0, marginTop: 16 }}>
            <VPPArchitecture />
          </div>
          <T.Cap color={c.textDim} style={{ padding: '6px 56px 32px', flexShrink: 0 }}>
            Sources: ENTSO-E FCR Technical Requirements 2024 · CharIN / BCMU V2G standards
          </T.Cap>
        </div>
        <Notes>
          Walk the architecture left to right.
          Left: edge devices — EV chargers, batteries, solar, heat pumps.
          Centre: Flexa VPP platform — Kubernetes, Kafka.
          Right: market interfaces — FCR, aFRR, day-ahead, smart charging schedules.
          The EV charger is a first-class citizen: receives charge commands via MQTT,
          reports SoC and availability, dispatched per minute.
        </Notes>
      </Slide>

      {/* ════════════════════════════════════════════════════
          6 · FROM DUMB CHARGING TO V2G
      ════════════════════════════════════════════════════ */}
      <Slide backgroundColor={c.bg} padding={SLIDE_PAD}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <T.Label color={brandColors.secondary}>Bidirectional Grid</T.Label>
          <T.Title color={brandColors.secondary}>From Dumb Charging to Vehicle-to-Grid</T.Title>
          <T.Lead>
            Uncontrolled EV charging creates an evening demand spike exactly when the grid is most stressed.
            Smart charging shifts that load. V2G goes further — the car becomes a distributed battery,
            injecting power back to the grid when it's most needed and most profitable.
          </T.Lead>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <GridFlowDemo width="100%" />
          </div>
          <Row gap={10} style={{ marginTop: 10 }}>
            {[
              { label: 'Dumb charging',  desc: '18:00 — EV plugs in immediately. Adds to peak demand at highest prices, most fossil generation.', color: brandColors.danger },
              { label: 'Smart charging', desc: 'Charge delayed to 01:00 — overnight rates, renewable surplus. Same range, fraction of the cost.', color: brandColors.primary },
              { label: 'V2G',            desc: '18:00 peak — EV exports 5 kW to the grid. Owner earns FCR / peak revenue. Grid gets instant flexibility.', color: brandColors.secondary },
            ].map(item => (
              <div key={item.label} style={{ flex: 1, background: c.surface,
                border: `1px solid ${item.color}25`, borderLeft: `3px solid ${item.color}`,
                borderRadius: 8, padding: '12px 14px' }}>
                <T.Label color={item.color}>{item.label}</T.Label>
                <T.Body color={c.textMuted} style={{ marginBottom: 0, fontSize: 13 }}>{item.desc}</T.Body>
              </div>
            ))}
          </Row>
        </div>
        <Notes>
          The progression: Dumb → Smart → V2G.
          Every EV today can do smart charging with software alone.
          V2G requires a bidirectional charger — VW, Renault, Honda, Hyundai all launching 2024–2026.
          The hardware problem is being solved by the automotive industry.
          The missing piece is the aggregation software — the VPP.
        </Notes>
      </Slide>

      {/* ════════════════════════════════════════════════════
          7 · RESPONSE SPEED
      ════════════════════════════════════════════════════ */}
      <Slide backgroundColor={c.bg} padding={SLIDE_PAD}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <T.Label color={brandColors.danger}>Speed Matters</T.Label>
          <T.Title color={brandColors.danger}>Why EV Fleets Can Outperform Gas Peakers</T.Title>
          <T.Lead>
            Grid frequency emergencies unfold in seconds. Gas turbines respond in minutes.
            An EV fleet managed by a VPP can ramp up or down in under a second — before a conventional
            generator even receives the dispatch signal.
          </T.Lead>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 8 }}>
            <ResponseTimeline width={1200} height={112} />
          </div>
          <Rule c={c} />
          <Row gap={12} style={{ marginTop: 8 }}>
            <StatCard n="< 1 s"     label="EV fleet ramp-up via smart charging VPP" color={brandColors.secondary} />
            <StatCard n="10–30 min" label="Gas turbine cold-start response"           color={brandColors.danger} />
            <StatCard n="100 kW"    label="Bidirectional charger peak power (DC V2G)" color={brandColors.primary} sub="Per vehicle — fleet scales linearly" />
            <StatCard n="30 sec"    label="FCR compliance window (ENTSO-E)"           color={brandColors.primary} />
          </Row>
          <T.Cap color={c.textDim} style={{ marginTop: 8 }}>
            Sources: ENTSO-E FCR Technical Requirements 2024 · CharIN / Bidirectional Charging Management Unit (BCMU) standards
          </T.Cap>
        </div>
        <Notes>
          The EV charger is a software-controlled load — not a mechanical system.
          No turbine to spin up, no combustion to manage.
          The charger changes its power setpoint: a software command that takes milliseconds.
          An EV fleet can provide FCR — the fastest and most valuable grid service — with no hardware changes.
          Just software, scheduling, and a grid connection agreement.
        </Notes>
      </Slide>

      {/* ════════════════════════════════════════════════════
          8 · THE FLEXA MODEL
      ════════════════════════════════════════════════════ */}
      <Slide backgroundColor={c.bg} padding={SLIDE_PAD}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <T.Label color={brandColors.primary}>Case Study</T.Label>
          <T.Title>The Flexa Model — Smart Charging at Scale</T.Title>
          <T.Lead>
            Flexa is the VPP built by Enpal and Entrix. Each enrolled home includes rooftop solar,
            a home battery, an EV charger, and a heat pump — all coordinated as a single flexible unit.
            The EV charger is a core component of the flexibility stack, not an afterthought.
          </T.Lead>
          <Rule c={c} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, flex: 1, marginTop: 8 }}>
            {[
              { title: 'EV Charging Integration', color: brandColors.primary,   body: 'Flexa schedules EV charging based on SoC, departure time, and real-time market prices. OCPP over MQTT. Homeowner override always available.' },
              { title: 'Market Participation',    color: brandColors.secondary, body: 'EV fleet contributes to FCR capacity and energy arbitrage. Charge at negative prices, avoid evening peak — up to €300/yr in value per vehicle.' },
              { title: 'Home Energy Management', color: brandColors.primary,   body: 'The WISH protocol resolves conflicts: homeowner departure time always takes priority over grid signals. No range anxiety, no surprises.' },
              { title: 'Real-Time Telemetry',    color: brandColors.secondary, body: 'SoC, charging power, and availability reported every 20 seconds per charger. Protobuf over MQTT via EMQX. Fleet state visible in real time.' },
            ].map(item => (
              <div key={item.title} style={{ background: c.surface, border: `1px solid ${item.color}25`,
                borderLeft: `3px solid ${item.color}`, borderRadius: 10, padding: '14px 18px' }}>
                <T.Label color={item.color}>{item.title}</T.Label>
                <T.Body color={c.textMuted} style={{ marginBottom: 0 }}>{item.body}</T.Body>
              </div>
            ))}
          </div>
          <T.Cap color={c.textDim} style={{ marginTop: 10 }}>
            Flexa = Enpal × Entrix. EV scheduling on Kubernetes via Dapr → Kafka → EMQX MQTT → home HEMS → OCPP charger.
          </T.Cap>
        </div>
        <Notes>
          The Flexa model demonstrates that EV charging is not a separate problem from solar/battery management.
          They are solved together — same platform, same HEMS, same VPP controller.
          The WISH protocol is key: homeowner departure time always overrides grid signals.
          No EV owner will tolerate arriving at a low-battery car because the grid needed their kWh.
        </Notes>
      </Slide>

      {/* ════════════════════════════════════════════════════
          9 · §14a
      ════════════════════════════════════════════════════ */}
      <Slide backgroundColor={c.bg} padding={SLIDE_PAD}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <T.Label color={brandColors.primary}>Policy Framework</T.Label>
          <T.Title>§14a EnWG — EV Chargers as Controllable Loads</T.Title>
          <T.Lead>
            Since January 2024, Germany's §14a Energy Industry Act gives DSOs the right to temporarily
            dim EV chargers during grid congestion — in exchange for reduced grid fees for the homeowner.
            EV chargers are explicitly named in the regulation.
          </T.Lead>
          <Row gap={10} style={{ marginTop: 12, flex: 1, alignItems: 'flex-start' }}>
            <Col flex={2} gap={8}>
              {[
                { heading: 'For EV owners',              color: brandColors.secondary, body: 'Reduced network fees (~€100–200/yr) for short-duration power dimming. Not blocking — minimum 4.2 kW always guaranteed.' },
                { heading: 'For network operators (DSOs)', color: brandColors.primary,   body: 'EV charging creates predictable local congestion peaks. §14a gives DSOs a software-first tool to manage these without hardware upgrades.' },
                { heading: 'For VPP operators',           color: brandColors.primary,   body: 'A regulatory mandate to aggregate controllable EV chargers at scale. Flexa enrolls chargers under §14a automatically — compliance becomes market position.' },
                { heading: 'European trajectory',         color: c.textMuted,           body: 'EU Electricity Market Design Regulation (2024) requires all member states to implement equivalent frameworks, including for EV chargers.' },
              ].map(item => (
                <div key={item.heading} style={{ background: c.surface, border: `1px solid ${item.color}20`,
                  borderRadius: 8, padding: '12px 16px', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <AccentBar color={item.color} />
                  <div>
                    <T.Label color={item.color}>{item.heading}</T.Label>
                    <T.Body color={c.textMuted} style={{ marginBottom: 0 }}>{item.body}</T.Body>
                  </div>
                </div>
              ))}
            </Col>
            <Col flex={1} gap={14} style={{ background: c.surface, border: `1px solid ${brandColors.primary}25`, borderRadius: 10, padding: 18 }}>
              <T.Label color={brandColors.primary}>Key numbers</T.Label>
              <div><T.StatMd color={brandColors.primary}>Jan 2024</T.StatMd><T.Cap color={c.textDim}>§14a entered into force</T.Cap></div>
              <Rule c={c} my={4} />
              <div><T.StatMd color={brandColors.secondary}>~2 million</T.StatMd><T.Cap color={c.textDim}>EV chargers eligible in Germany by 2026</T.Cap></div>
              <Rule c={c} my={4} />
              <div><T.StatMd color={brandColors.primary}>4.2 kW</T.StatMd><T.Cap color={c.textDim}>Minimum guaranteed charging power — range always protected</T.Cap></div>
              <Rule c={c} my={4} />
              <div><T.StatMd color={c.textDim}>27</T.StatMd><T.Cap color={c.textDim}>EU member states required to implement equivalent EV flexibility frameworks</T.Cap></div>
            </Col>
          </Row>
        </div>
        <Notes>
          §14a creates a regulatory right to aggregate at scale.
          The 4.2 kW floor is important: "dimming" never blocks driving.
          11 kW average charger → dimmed to 4.2 kW = 60% reduction, still 50 km/hr of range.
          The European rollout is the next wave — replicated across all 27 member states.
        </Notes>
      </Slide>

      {/* ════════════════════════════════════════════════════
          10 · EV REVENUE STREAMS
      ════════════════════════════════════════════════════ */}
      <Slide backgroundColor={c.bg} padding={SLIDE_PAD}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <T.Label color={brandColors.secondary}>Revenue Model</T.Label>
          <T.Title color={brandColors.secondary}>Smart Charging Revenue Streams — Per Vehicle</T.Title>
          <T.Lead>
            A smart-charged EV participates in multiple value streams simultaneously.
            The VPP optimises allocation in real time — always ensuring the driver has the range they need.
          </T.Lead>
          <Col gap={8} style={{ flex: 1, marginTop: 8, justifyContent: 'center' }}>
            {[
              { market: 'Energy Arbitrage — charge at negative prices', timescale: 'Daily',       value: '€100–250/yr', color: brandColors.primary,   body: 'Charge when wholesale prices are negative or very low (midday solar surplus). Avoid evening peak tariffs.' },
              { market: 'FCR — Frequency Containment Reserve',          timescale: '< 30 sec',    value: '€50–120/yr',  color: brandColors.danger,    body: 'EV fleet adjusts charging power symmetrically to stabilise 50 Hz. Weekly capacity payment for availability.' },
              { market: 'aFRR — Automatic Frequency Restoration',       timescale: '< 5 min',     value: '€40–100/yr',  color: brandColors.primary,   body: 'Asymmetric up/down bids. EV chargers reduce or increase load on signal. Capacity + energy payment.' },
              { market: 'V2G Export — peak grid revenue',               timescale: 'Evening peak', value: '€150–400/yr', color: brandColors.secondary, body: 'Bidirectional charger exports stored energy at peak pricing. Requires V2G-capable vehicle. Revenue split with owner.' },
            ].map(item => (
              <div key={item.market} style={{ background: c.surface, border: `1px solid ${item.color}25`,
                borderRadius: 8, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{ width: 110, flexShrink: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: item.color, fontFamily: mono }}>{item.timescale}</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: item.color, fontFamily: mono, marginBottom: 3 }}>{item.market}</div>
                  <T.Body color={c.textMuted} style={{ marginBottom: 0, fontSize: 13 }}>{item.body}</T.Body>
                </div>
                <div style={{ background: `${item.color}12`, border: `1px solid ${item.color}25`,
                  borderRadius: 8, padding: '6px 12px', textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: item.color, fontFamily: mono }}>{item.value}</div>
                </div>
              </div>
            ))}
          </Col>
          <T.Cap color={c.textDim} style={{ marginTop: 8 }}>
            Indicative ranges — EPEX SPOT, ENTSO-E PICASSO, BNetzA 2024. V2G assumes DC bidirectional charger.
            Combined smart charging + V2G:{' '}
            <span style={{ color: brandColors.primary, fontWeight: 600 }}>up to €500–800/yr per vehicle</span>
            {' '}at current market prices.
          </T.Cap>
        </div>
        <Notes>
          €500–800/yr is 1–2 years of electricity cost recovered through smart charging and V2G.
          For fleet operators the economics are even stronger.
          The VPP takes a revenue share for providing software, forecasting, and market access.
        </Notes>
      </Slide>

      {/* ════════════════════════════════════════════════════
          11 · FLEET SCALE
      ════════════════════════════════════════════════════ */}
      <Slide backgroundColor={c.bg} padding={SLIDE_PAD}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <T.Label color={brandColors.primary}>Fleet Scale</T.Label>
          <T.Title>The EV Flexibility Opportunity in Numbers</T.Title>
          <T.Lead>
            The scale of the EV fleet already on European roads represents a flexibility resource
            larger than all installed grid-scale batteries combined.
            The bottleneck is not hardware — it is aggregation software.
          </T.Lead>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginTop: 12 }}>
            <StatCard n="17.6M"    label="EVs on European roads (2025)"                       color={brandColors.primary}   sub="Growing ~30% per year" />
            <StatCard n="~500 GWh" label="Total EV battery capacity in Europe"                color={brandColors.secondary} sub="More than all grid-scale storage" />
            <StatCard n="95%"      label="Time EVs are parked — available for grid services"  color={brandColors.primary}   sub="The window for smart charging & V2G" />
            <StatCard n="11 kW"    label="Average home charger power (AC)"                    color={brandColors.secondary} sub="Fleet of 100K = 1.1 GW controllable" />
            <StatCard n="€500–800" label="Annual value per EV (smart charging + V2G)"         color={brandColors.primary}   sub="At current European market prices" />
            <StatCard n="€8–12B"   label="European ancillary services TAM"                    color={c.textDim}             sub="EVs are the fastest-growing segment" />
          </div>
          <Rule c={c} />
          <T.Lead color={c.textMuted} style={{ marginTop: 8, fontStyle: 'italic', fontSize: 14 }}>
            "The largest battery in Europe is already in people's garages.
            We just need the software to make it grid-aware."
          </T.Lead>
        </div>
        <Notes>
          All of Europe's grid-scale battery installations combined are ~50–80 GWh.
          EVs already dwarf that — and the fleet doubles every 2–3 years.
          This is not a resource that needs new infrastructure.
          It is infrastructure that already exists, sitting idle, waiting for aggregation software.
        </Notes>
      </Slide>

      {/* ════════════════════════════════════════════════════
          12 · EUROPEAN OPPORTUNITY
      ════════════════════════════════════════════════════ */}
      <Slide backgroundColor={c.bg} padding={SLIDE_PAD}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <T.Label>European Opportunity</T.Label>
          <T.Title>Why EV Flexibility Scales Across Europe</T.Title>
          <T.Lead>
            The EU 2035 ICE ban, REPowerEU targets, and the Electricity Market Design Regulation create
            structural demand for EV flexibility across every member state.
            The Flexa model is not a German curiosity — it is a replicable blueprint.
          </T.Lead>
          <Row gap={10} style={{ flex: 1, marginTop: 10, alignItems: 'flex-start' }}>
            <Col flex={1} gap={8}>
              <T.Label color={c.textDim}>Structural drivers</T.Label>
              {[
                { point: 'EU 2035 ICE ban mandates full EV transition — 30M+ new EVs per year across Europe', color: brandColors.primary },
                { point: 'REPowerEU: 45% renewable by 2030 — EV flexibility required to absorb surplus', color: brandColors.primary },
                { point: 'EU EMD Regulation 2024: all 27 states must implement EV charger flexibility frameworks', color: brandColors.secondary },
                { point: 'V2G-capable vehicles from VW, Renault, Honda, Hyundai launching 2024–2026', color: brandColors.secondary },
                { point: 'Rising grid congestion costs give DSOs strong incentive to aggregate local EV flexibility', color: c.textMuted },
              ].map(item => (
                <div key={item.point} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: item.color, marginTop: 6, flexShrink: 0 }} />
                  <T.Body color={c.textMuted} style={{ marginBottom: 0 }}>{item.point}</T.Body>
                </div>
              ))}
            </Col>
            <Col flex={1} gap={8}>
              <T.Label color={c.textDim}>National market snapshots</T.Label>
              {[
                { country: 'Netherlands', color: brandColors.primary,   detail: 'Highest EV penetration in Europe. Grid congestion critical. DSOs already procuring smart charging flexibility.' },
                { country: 'Norway',      color: brandColors.secondary, detail: '90%+ new car sales are EVs. V2G pilots ongoing with Statkraft and Eviny. Near-term large-scale deployment.' },
                { country: 'Germany',     color: brandColors.primary,   detail: '§14a in force since Jan 2024. Flexa already aggregating EV chargers at scale. Blueprint for EU rollout.' },
                { country: 'UK',          color: brandColors.secondary, detail: 'V2G Roadmap active. Octopus Energy running the world\'s largest V2G trial (2025).' },
                { country: 'France',      color: c.textMuted,           detail: 'EDF and Enedis launching managed charging. V2G regulatory framework under consultation 2025.' },
              ].map(item => (
                <div key={item.country} style={{ background: c.surface,
                  border: `1px solid ${item.color}20`, borderLeft: `3px solid ${item.color}`,
                  borderRadius: 8, padding: '10px 14px' }}>
                  <T.Label color={item.color}>{item.country}</T.Label>
                  <T.Body color={c.textMuted} style={{ marginBottom: 0, fontSize: 13 }}>{item.detail}</T.Body>
                </div>
              ))}
            </Col>
          </Row>
        </div>
        <Notes>
          The market structure is identical across Europe: EV adoption accelerating,
          grid capacity constrained, regulators writing flexibility frameworks.
          The company that builds the aggregation layer in each market first captures a structural position —
          switching costs are high once a charger fleet is enrolled.
        </Notes>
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
            background: `linear-gradient(90deg, transparent, ${brandColors.primary}, transparent)` }} />

          <Col gap={24} style={{ alignItems: 'center', maxWidth: 900, position: 'relative', zIndex: 1 }}>
            <FlexaLogo height={40} />

            <div style={{ width: 60, height: 2, borderRadius: 1, background: `${brandColors.primary}50`, margin: '4px 0' }} />

            <div style={{ fontSize: 32, fontWeight: 800, lineHeight: 1.4, color: c.textMuted, fontFamily: font }}>
              The largest battery in Europe
            </div>
            <div style={{ fontSize: 32, fontWeight: 800, lineHeight: 1.4, color: c.text, fontFamily: font }}>
              is already in people's garages.
            </div>
            <div style={{ fontSize: 32, fontWeight: 800, lineHeight: 1.4, color: brandColors.primary, fontFamily: font }}>
              We just need the software. Ours is live.
            </div>

            <div style={{ width: 60, height: 2, borderRadius: 1, background: c.surfaceLight }} />

            <div style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: c.text, fontFamily: font }}>Ana Garcia</div>
                <div style={{ fontSize: 12, color: c.textDim, fontFamily: font, marginTop: 2 }}>Product Manager · Flexa</div>
              </div>
              <div style={{ width: 1, height: 14, background: c.surfaceLight }} />
              <div style={{ fontSize: 12, color: c.textDim, fontFamily: font }}>flexa.energy</div>
              <div style={{ width: 1, height: 14, background: c.surfaceLight }} />
              {/* TODO: replace with your event name */}
              <div style={{ fontSize: 12, color: c.textDim, fontFamily: font }}>[Event Name] · 2026</div>
            </div>
          </Col>
        </div>
        <Notes>
          One clean ending. The closing line echoes the opening argument — now proven.
          EVs are the most significant new grid resource of the next decade.
          17.6 million vehicles on European roads. ~500 GWh of storage.
          The hardware is solved by the automotive industry.
          The software — aggregation, scheduling, market participation — that is the VPP.
          Stay on screen for questions.
        </Notes>
      </Slide>

    </Deck>
    </>
  );
}

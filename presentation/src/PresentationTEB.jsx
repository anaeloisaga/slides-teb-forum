import React from 'react';
import { Deck, Slide, Notes } from 'spectacle';
import { colors } from './theme';
import StaticTexasGrid from './components/StaticTexasGrid';
import RenewableGrowthChart from './components/RenewableGrowthChart';
import VPPArchitecture from './components/VPPArchitecture';
import ResponseTimeline from './components/ResponseTimeline';
import ThankYouBackground from './components/ThankYouBackground';
import GridFlowDemo from './components/GridFlowDemo';

// ─── Typography system ────────────────────────────────────────────────────────
const T = {
  Title: ({ children, color = colors.primary, center = false }) => (
    <div
      style={{
        fontSize: '34px',
        fontWeight: 800,
        fontFamily: '"Inter", system-ui, sans-serif',
        lineHeight: 1.15,
        color,
        textShadow: `0 0 40px ${color}30`,
        textAlign: center ? 'center' : 'left',
        marginBottom: '8px',
      }}
    >
      {children}
    </div>
  ),
  Label: ({ children, color = colors.textDim }) => (
    <div
      style={{
        fontSize: '11px',
        fontFamily: '"JetBrains Mono", monospace',
        fontWeight: 600,
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
        color,
        marginBottom: '6px',
      }}
    >
      {children}
    </div>
  ),
  Lead: ({ children, color = colors.textMuted, center = false, style = {} }) => (
    <div
      style={{
        fontSize: '16px',
        fontFamily: '"Inter", system-ui, sans-serif',
        lineHeight: 1.6,
        color,
        textAlign: center ? 'center' : 'left',
        marginBottom: '10px',
        ...style,
      }}
    >
      {children}
    </div>
  ),
  Body: ({ children, color = colors.textMuted, style = {} }) => (
    <div
      style={{
        fontSize: '14px',
        fontFamily: '"Inter", system-ui, sans-serif',
        lineHeight: 1.65,
        color,
        marginBottom: '8px',
        ...style,
      }}
    >
      {children}
    </div>
  ),
  Cap: ({ children, color = colors.textDim }) => (
    <div
      style={{
        fontSize: '12px',
        fontFamily: '"JetBrains Mono", monospace',
        color,
        lineHeight: 1.5,
        marginTop: '6px',
      }}
    >
      {children}
    </div>
  ),
  StatLg: ({ children, color = colors.primary }) => (
    <div
      style={{
        fontSize: '42px',
        fontWeight: 800,
        fontFamily: '"Inter", system-ui, sans-serif',
        color,
        textShadow: `0 0 24px ${color}30`,
        lineHeight: 1.1,
      }}
    >
      {children}
    </div>
  ),
  StatMd: ({ children, color = colors.primary }) => (
    <div
      style={{
        fontSize: '26px',
        fontWeight: 700,
        fontFamily: '"Inter", system-ui, sans-serif',
        color,
        textShadow: `0 0 16px ${color}25`,
        lineHeight: 1.2,
      }}
    >
      {children}
    </div>
  ),
};

// ─── Layout constants ─────────────────────────────────────────────────────────
const SLIDE_PAD = '40px 56px';
const bg = colors.bg;

// ─── Spectacle theme ──────────────────────────────────────────────────────────
const spectacleTheme = {
  colors: {
    primary: colors.text,
    secondary: colors.textMuted,
    tertiary: colors.primary,
  },
  fonts: {
    header: '"Inter", system-ui, sans-serif',
    text: '"Inter", system-ui, sans-serif',
    monospace: '"JetBrains Mono", monospace',
  },
};

// ─── Slide template footer ────────────────────────────────────────────────────
const slideTemplate = ({ slideNumber, numberOfSlides }) => (
  <div
    style={{
      position: 'absolute',
      bottom: '14px',
      left: 0,
      right: 0,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '0 56px',
      pointerEvents: 'none',
    }}
  >
    <div
      style={{
        fontSize: '11px',
        fontFamily: '"JetBrains Mono", monospace',
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        color: colors.textDim,
      }}
    >
      TEB FORUM VIENNA 2026
    </div>
    <div
      style={{
        fontSize: '11px',
        fontFamily: '"JetBrains Mono", monospace',
        color: colors.textDim,
      }}
    >
      {slideNumber} / {numberOfSlides}
    </div>
  </div>
);

// ─── Small reusable primitives ────────────────────────────────────────────────
const StatCard = ({ n, label, color, sub }) => (
  <div
    style={{
      flex: 1,
      background: colors.surface,
      border: `1px solid ${color}30`,
      borderRadius: '10px',
      padding: '18px 20px',
      textAlign: 'center',
    }}
  >
    <T.StatLg color={color}>{n}</T.StatLg>
    <T.Body color={colors.textMuted} style={{ marginTop: '4px', marginBottom: 0, textAlign: 'center' }}>{label}</T.Body>
    {sub && <T.Cap color={colors.textDim}>{sub}</T.Cap>}
  </div>
);

const Tag = ({ children, color }) => (
  <span
    style={{
      display: 'inline-block',
      padding: '3px 10px',
      borderRadius: '12px',
      fontSize: '12px',
      fontFamily: '"JetBrains Mono", monospace',
      fontWeight: 600,
      background: `${color}18`,
      color,
      border: `1px solid ${color}30`,
      marginRight: '8px',
      marginBottom: '4px',
    }}
  >
    {children}
  </span>
);

const Divider = ({ color = colors.surfaceLight }) => (
  <div style={{ height: '1px', background: color, margin: '12px 0' }} />
);

// ─── Presentation ─────────────────────────────────────────────────────────────
export default function PresentationTEB() {
  return (
    <Deck theme={spectacleTheme} template={slideTemplate}>

      {/* ══════════════════════════════════════════════════════
          SLIDE 1 — Title
      ══════════════════════════════════════════════════════ */}
      <Slide backgroundColor={bg} padding="0">
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            padding: SLIDE_PAD,
          }}
        >
          {/* Background grid graphic */}
          <div
            style={{
              position: 'absolute',
              top: '-5%',
              right: '-10%',
              width: '75%',
              height: '110%',
              pointerEvents: 'none',
              opacity: 0.08,
            }}
          >
            <StaticTexasGrid width={680} height={680} />
          </div>

          <div style={{ position: 'relative', zIndex: 1 }}>
            <T.Label color={colors.primary}>TEB Forum Vienna 2026</T.Label>
            <div
              style={{
                fontSize: '48px',
                fontWeight: 800,
                fontFamily: '"Inter", system-ui, sans-serif',
                lineHeight: 1.1,
                color: colors.primary,
                textShadow: `0 0 60px ${colors.primary}30`,
                marginBottom: '12px',
                marginTop: '16px',
              }}
            >
              The Virtual Power Plant
            </div>
            <div
              style={{
                fontSize: '20px',
                fontFamily: '"Inter", system-ui, sans-serif',
                color: colors.textMuted,
                marginBottom: '40px',
                lineHeight: 1.5,
              }}
            >
              Flexibility, Decentralisation &amp; Grid Resilience
            </div>
            <Divider color={colors.surfaceLight} />
            <div
              style={{
                display: 'flex',
                gap: '32px',
                justifyContent: 'center',
                marginTop: '20px',
              }}
            >
              <Tag color={colors.primary}>Energy Flexibility</Tag>
              <Tag color={colors.success}>Distributed Assets</Tag>
              <Tag color={colors.accent}>Grid Resilience</Tag>
            </div>
          </div>
        </div>
        <Notes>
          Welcome. In the next 15 minutes I want to show you why the energy grid is one of the most
          exciting distributed systems challenges of our era — and why a new category of software,
          the Virtual Power Plant, is the key to unlocking both resilience and the renewables transition.
        </Notes>
      </Slide>

      {/* ══════════════════════════════════════════════════════
          SLIDE 2 — The grid is changing
      ══════════════════════════════════════════════════════ */}
      <Slide backgroundColor={bg} padding={SLIDE_PAD}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <T.Label color={colors.danger}>The Grid Is Changing</T.Label>
          <T.Title color={colors.danger}>Built for a Different World</T.Title>
          <T.Lead>
            The electricity grid was engineered in the 1950s: a handful of large centralised generators
            pushing power in one direction to passive consumers. For 70 years, that model held.
            Then came distributed solar, batteries, EVs — and the old assumptions broke.
          </T.Lead>

          <div style={{ flex: 1, display: 'flex', alignItems: 'center', marginTop: '8px' }}>
            <GridFlowDemo width="100%" />
          </div>

          <div
            style={{
              display: 'flex',
              gap: '12px',
              marginTop: '12px',
            }}
          >
            {[
              { label: 'Old grid', desc: 'Few large generators → one-way flow → passive homes', color: colors.textDim },
              { label: 'New grid', desc: 'Millions of prosumers ↔ bidirectional ↔ active edge', color: colors.primary },
            ].map(item => (
              <div
                key={item.label}
                style={{
                  flex: 1,
                  background: colors.surface,
                  border: `1px solid ${item.color}25`,
                  borderRadius: '8px',
                  padding: '12px 16px',
                }}
              >
                <T.Label color={item.color}>{item.label}</T.Label>
                <T.Body color={colors.textMuted} style={{ marginBottom: 0 }}>{item.desc}</T.Body>
              </div>
            ))}
          </div>
        </div>
        <Notes>
          February 2021: a polar vortex hit Texas. 52 GW of generation went offline.
          4.5 million homes lost power for days. 246 people died.
          The grid was 4 minutes and 37 seconds from total cold-restart collapse.
          This is what a centralised, inflexible grid looks like under stress.
          The answer is not more centralisation — it's intelligent distribution.
        </Notes>
      </Slide>

      {/* ══════════════════════════════════════════════════════
          SLIDE 3 — Renewable growth / duck curve
      ══════════════════════════════════════════════════════ */}
      <Slide backgroundColor={bg} padding="24px 40px">
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <T.Label color={colors.accent}>Renewable Revolution</T.Label>
          <T.Title color={colors.accent}>The Duck Curve Problem</T.Title>
          <T.Lead>
            Renewable capacity is growing exponentially. Germany already generates over 50% of its electricity
            from wind and solar. But cheap clean energy creates a new grid stress: the duck curve.
            Solar floods the grid at midday — prices collapse, sometimes go negative. At sunset,
            demand ramps steeply while solar disappears. The grid needs ramping capacity it was never designed to provide.
          </T.Lead>

          <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <RenewableGrowthChart width={720} height={360} />
          </div>

          <div
            style={{
              display: 'flex',
              gap: '10px',
              marginTop: '8px',
            }}
          >
            <StatCard
              n="50%+"
              label="German electricity from renewables (2024)"
              color={colors.accent}
            />
            <StatCard
              n="19 TWh"
              label="Renewable energy curtailed in Germany (2023)"
              color={colors.danger}
              sub="Enough to power 5.5 million homes"
            />
            <StatCard
              n="€554M"
              label="Paid to generators to NOT produce (BNetzA 2024)"
              color={colors.danger}
            />
          </div>
        </div>
        <Notes>
          The duck curve is named for its shape: a deep belly at midday when solar peaks,
          then a steep neck as evening demand ramps. The deeper the belly, the harder the ramp.
          Germany curtailed 19 TWh of perfectly good clean energy in 2023 — not because demand was absent,
          but because the grid had no flexible buffer to absorb the surplus.
          This is the problem a VPP was built to solve.
        </Notes>
      </Slide>

      {/* ══════════════════════════════════════════════════════
          SLIDE 4 — What is a VPP
      ══════════════════════════════════════════════════════ */}
      <Slide backgroundColor={bg} padding={SLIDE_PAD}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <T.Label color={colors.primary}>Definition</T.Label>
          <T.Title>What Is a Virtual Power Plant?</T.Title>
          <T.Lead>
            A Virtual Power Plant is software that aggregates thousands of distributed energy resources —
            rooftop solar, home batteries, EV chargers, heat pumps — and coordinates them to act
            as a single dispatchable unit visible to the electricity market. No new power station.
            No new transmission lines. Just software orchestrating assets that already exist.
          </T.Lead>

          <Divider />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '10px',
              flex: 1,
              marginTop: '4px',
            }}
          >
            {[
              {
                icon: '☀',
                title: 'Rooftop Solar',
                body: 'Generation that can be shaped — charge batteries during surplus, export during scarcity.',
                color: colors.solar,
              },
              {
                icon: '⚡',
                title: 'Home Batteries',
                body: 'Fast-responding storage. From market signal to grid response in under 200 ms.',
                color: colors.success,
              },
              {
                icon: '🚗',
                title: 'Electric Vehicles',
                body: 'Flexible charging load. Shift demand to off-peak windows or feed back to the grid (V2G).',
                color: colors.primary,
              },
              {
                icon: '🌡',
                title: 'Heat Pumps',
                body: 'Thermal mass as a buffer. Pre-heat or pre-cool to bank cheap energy without consumer impact.',
                color: colors.accent,
              },
            ].map(item => (
              <div
                key={item.title}
                style={{
                  background: colors.surface,
                  border: `1px solid ${item.color}25`,
                  borderRadius: '10px',
                  padding: '14px 18px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                  <span style={{ fontSize: '20px' }}>{item.icon}</span>
                  <T.Label color={item.color}>{item.title}</T.Label>
                </div>
                <T.Body color={colors.textMuted} style={{ marginBottom: 0 }}>{item.body}</T.Body>
              </div>
            ))}
          </div>

          <T.Cap color={colors.textDim} style={{ marginTop: '10px' }}>
            The VPP operator aggregates these assets, participates in wholesale and balancing markets,
            and passes value back to asset owners as lower bills or direct revenue.
          </T.Cap>
        </div>
        <Notes>
          Key insight for this audience: no new infrastructure is required.
          The assets are already in homes across Europe.
          The missing piece is the coordination layer — the VPP software stack.
          Think of it as the Kubernetes of the energy grid: a control plane that schedules
          workloads (charging, discharging, curtailment) across a distributed fleet of nodes (homes).
        </Notes>
      </Slide>

      {/* ══════════════════════════════════════════════════════
          SLIDE 5 — VPP Architecture
      ══════════════════════════════════════════════════════ */}
      <Slide backgroundColor={bg} padding="0">
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              padding: `${SLIDE_PAD}`,
              paddingBottom: 0,
              zIndex: 10,
              pointerEvents: 'none',
            }}
          >
            <T.Label color={colors.primary}>System Architecture</T.Label>
            <T.Title>From Market Signal to Battery Response</T.Title>
            <T.Lead>
              The full command flow: energy market → VPP controller → Kafka → MQTT → individual home.
              Every battery in the fleet responds within seconds.
            </T.Lead>
          </div>
          <VPPArchitecture />
        </div>
        <Notes>
          Walk through the architecture left to right.
          Left: distributed edge — solar panels, batteries, EV chargers, heat pumps in homes.
          Centre: the VPP platform — Kubernetes-orchestrated control plane, event-driven via Kafka.
          Right: market interfaces — FCR, aFRR, day-ahead, intraday, peak shaving, energy arbitrage.
          The latency from market signal to device response is measured in seconds, not minutes.
          This is what makes grid-scale frequency response possible from home batteries.
        </Notes>
      </Slide>

      {/* ══════════════════════════════════════════════════════
          SLIDE 6 — Grid Flow Demo
      ══════════════════════════════════════════════════════ */}
      <Slide backgroundColor={bg} padding={SLIDE_PAD}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <T.Label color={colors.success}>Bidirectional Grid</T.Label>
          <T.Title color={colors.success}>From One-Way to Two-Way Energy Flow</T.Title>
          <T.Lead>
            The traditional grid was a one-way street: generation pushed power down to consumers.
            A VPP-enabled grid is a dynamic network where every home can be both producer and consumer —
            injecting surplus, absorbing excess, and responding to grid signals in real time.
          </T.Lead>

          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <GridFlowDemo width="100%" />
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
            {[
              {
                label: 'Traditional flow',
                desc: 'Central generation → transmission → distribution → passive consumption',
                color: colors.textDim,
              },
              {
                label: 'VPP-enabled flow',
                desc: 'Prosumers export surplus solar, batteries respond to frequency events, EVs shift load',
                color: colors.success,
              },
              {
                label: 'Resilience benefit',
                desc: 'Local generation and storage buffer outages — grid faults no longer cascade as readily',
                color: colors.primary,
              },
            ].map(item => (
              <div
                key={item.label}
                style={{
                  flex: 1,
                  background: colors.surface,
                  border: `1px solid ${item.color}25`,
                  borderRadius: '8px',
                  padding: '12px 14px',
                }}
              >
                <T.Label color={item.color}>{item.label}</T.Label>
                <T.Body color={colors.textMuted} style={{ marginBottom: 0, fontSize: '13px' }}>{item.desc}</T.Body>
              </div>
            ))}
          </div>
        </div>
        <Notes>
          Decentralisation is not just an ideological position — it has direct resilience benefits.
          When every neighbourhood has local generation and storage, a fault in the transmission network
          no longer means every home goes dark.
          South Australia demonstrated this in 2016 and again in 2019: the Tesla VPP kept participating
          homes supplied even during grid events that affected the rest of the state.
        </Notes>
      </Slide>

      {/* ══════════════════════════════════════════════════════
          SLIDE 7 — Response Speed
      ══════════════════════════════════════════════════════ */}
      <Slide backgroundColor={bg} padding={SLIDE_PAD}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <T.Label color={colors.danger}>Speed Matters</T.Label>
          <T.Title color={colors.danger}>Why 140 Milliseconds Changes Everything</T.Title>
          <T.Lead>
            Grid frequency emergencies unfold in seconds. The old toolkit — gas turbines, hydro —
            responds in minutes. A home battery fleet responds before a conventional generator
            even knows there is a problem.
          </T.Lead>

          <div
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: '8px',
            }}
          >
            <ResponseTimeline width={1200} height={112} />
          </div>

          <Divider />

          <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
            <StatCard n="140 ms" label="Battery fleet response time" color={colors.success} />
            <StatCard n="10–30 min" label="Gas turbine cold-start response" color={colors.danger} />
            <StatCard
              n="€1–5B"
              label="Cost of a major grid frequency event"
              color={colors.accent}
              sub="Avoided by fast-response flexibility"
            />
            <StatCard n="30 sec" label="FCR compliance window (ENTSO-E)" color={colors.primary} />
          </div>

          <T.Cap color={colors.textDim} style={{ marginTop: '8px' }}>
            Sources: ENTSO-E FCR Technical Requirements 2024; Bundesnetzagentur Monitoring Report 2024
          </T.Cap>
        </div>
        <Notes>
          FCR — Frequency Containment Reserve — requires response within 30 seconds.
          A home battery fleet can begin responding in 140 milliseconds — well inside that window
          and 4,000x faster than a coal plant.
          This is why home batteries are increasingly the preferred FCR asset in German and European markets:
          they are not just cheaper than gas peakers, they are physically faster.
        </Notes>
      </Slide>

      {/* ══════════════════════════════════════════════════════
          SLIDE 8 — The Flexa model
      ══════════════════════════════════════════════════════ */}
      <Slide backgroundColor={bg} padding={SLIDE_PAD}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <T.Label color={colors.primary}>Case Study</T.Label>
          <T.Title>The Flexa Model — Europe's Largest VPP</T.Title>
          <T.Lead>
            Flexa is the VPP operator built by Enpal and Entrix. Enpal installs and finances rooftop solar,
            batteries, EV chargers, and heat pumps across German homes. Flexa aggregates those assets
            and dispatches them as a single virtual power plant into wholesale and balancing markets.
          </T.Lead>

          <Divider />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', flex: 1, marginTop: '8px' }}>
            {[
              {
                title: 'Asset aggregation',
                body: 'Over 150,000 homes enrolled. Each home is a node — solar, battery, EV charger and heat pump coordinated as one.',
                color: colors.primary,
              },
              {
                title: 'Market participation',
                body: 'Active in FCR, aFRR, day-ahead and intraday markets. Revenue from multiple streams passed back to homeowners.',
                color: colors.success,
              },
              {
                title: 'Home Energy Management',
                body: 'The WISH protocol resolves conflicts between homeowner preferences, grid signals, and market instructions at the edge.',
                color: colors.accent,
              },
              {
                title: 'Real-time telemetry',
                body: 'Protobuf over MQTT via EMQX. Measurement data every 20 seconds per device. Streaming aggregation on Databricks.',
                color: colors.secondary,
              },
            ].map(item => (
              <div
                key={item.title}
                style={{
                  background: colors.surface,
                  border: `1px solid ${item.color}25`,
                  borderRadius: '10px',
                  padding: '14px 18px',
                }}
              >
                <T.Label color={item.color}>{item.title}</T.Label>
                <T.Body color={colors.textMuted} style={{ marginBottom: 0 }}>{item.body}</T.Body>
              </div>
            ))}
          </div>

          <T.Cap color={colors.textDim} style={{ marginTop: '10px' }}>
            Flexa = Enpal × Entrix joint venture. VPP Controller runs on Kubernetes with Dapr, dispatching
            via Kafka → EMQX MQTT → home IoT hub → device.
          </T.Cap>
        </div>
        <Notes>
          The Flexa model is important for this audience because it demonstrates commercial viability at scale.
          This is not a pilot — it is operating across 150,000+ homes in a live market.
          The business model: Enpal owns or finances the hardware; Flexa monetises the flexibility;
          homeowners receive lower bills. Grid operators receive reliable ancillary services.
          Regulators get a compliant, measurable flexibility resource.
        </Notes>
      </Slide>

      {/* ══════════════════════════════════════════════════════
          SLIDE 9 — §14a regulation
      ══════════════════════════════════════════════════════ */}
      <Slide backgroundColor={bg} padding={SLIDE_PAD}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <T.Label color={colors.accent}>Policy Framework</T.Label>
          <T.Title color={colors.accent}>§14a EnWG — Germany's Flexibility Framework</T.Title>
          <T.Lead>
            Since January 2024, Germany's §14a Energy Industry Act gives distribution network operators
            the right to temporarily dim controllable loads — EV chargers, heat pumps, battery systems —
            in exchange for reduced grid fees for homeowners. It is the first large-scale legal framework
            for residential demand flexibility in Europe.
          </T.Lead>

          <div style={{ display: 'flex', gap: '10px', marginTop: '12px', flex: 1, alignItems: 'flex-start' }}>
            <div style={{ flex: 2, display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {[
                {
                  heading: 'For homeowners',
                  body: 'Reduced network fees (around €100–200/yr) in exchange for short-duration power dimming events.',
                  color: colors.success,
                },
                {
                  heading: 'For network operators (DSOs)',
                  body: 'A software-driven alternative to costly grid reinforcement. Defer transformer upgrades by managing local peaks.',
                  color: colors.primary,
                },
                {
                  heading: 'For VPP operators',
                  body: 'A regulatory hook to aggregate controllable loads at scale with legal certainty. Flexa enrolls homes under §14a automatically.',
                  color: colors.accent,
                },
                {
                  heading: 'European trajectory',
                  body: 'The EU Electricity Market Design Regulation (2024) requires member states to establish similar frameworks. §14a is the template.',
                  color: colors.secondary,
                },
              ].map(item => (
                <div
                  key={item.heading}
                  style={{
                    background: colors.surface,
                    border: `1px solid ${item.color}20`,
                    borderRadius: '8px',
                    padding: '12px 16px',
                    display: 'flex',
                    gap: '12px',
                    alignItems: 'flex-start',
                  }}
                >
                  <div style={{ width: '4px', borderRadius: '2px', alignSelf: 'stretch', background: item.color, flexShrink: 0 }} />
                  <div>
                    <T.Label color={item.color}>{item.heading}</T.Label>
                    <T.Body color={colors.textMuted} style={{ marginBottom: 0 }}>{item.body}</T.Body>
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                flex: 1,
                background: colors.surface,
                border: `1px solid ${colors.accent}25`,
                borderRadius: '10px',
                padding: '18px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
              }}
            >
              <T.Label color={colors.accent}>Key numbers</T.Label>
              <div>
                <T.StatMd color={colors.accent}>Jan 2024</T.StatMd>
                <T.Cap>§14a entered into force</T.Cap>
              </div>
              <Divider />
              <div>
                <T.StatMd color={colors.primary}>~4 million</T.StatMd>
                <T.Cap>Controllable loads eligible in Germany by 2025</T.Cap>
              </div>
              <Divider />
              <div>
                <T.StatMd color={colors.success}>€100–200</T.StatMd>
                <T.Cap>Annual grid-fee saving per enrolled household</T.Cap>
              </div>
              <Divider />
              <div>
                <T.StatMd color={colors.textMuted}>27</T.StatMd>
                <T.Cap>EU member states required to implement equivalent frameworks (EMD Regulation 2024)</T.Cap>
              </div>
            </div>
          </div>
        </div>
        <Notes>
          §14a is significant for policymakers and finance in this room.
          It is proof that a workable regulatory model exists.
          The EU Electricity Market Design Regulation mandates similar frameworks across all member states.
          This creates a replicable playbook: establish the right to dim loads, provide fee incentives,
          create a market for aggregators. The VPP market unlocks at the moment that regulation is in place.
        </Notes>
      </Slide>

      {/* ══════════════════════════════════════════════════════
          SLIDE 10 — Market participation
      ══════════════════════════════════════════════════════ */}
      <Slide backgroundColor={bg} padding={SLIDE_PAD}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <T.Label color={colors.success}>Revenue Model</T.Label>
          <T.Title color={colors.success}>Market Participation — Four Revenue Streams</T.Title>
          <T.Lead>
            A VPP fleet does not depend on a single market. Multiple revenue streams stack — each rewarding
            a different characteristic of the asset. Faster response commands a higher price.
          </T.Lead>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1, marginTop: '8px', justifyContent: 'center' }}>
            {[
              {
                market: 'FCR — Frequency Containment Reserve',
                timescale: '< 30 seconds',
                mechanism: 'Symmetric ±response to maintain 50 Hz. Tendered weekly on PICASSO platform.',
                value: '€8–15/MW/hr',
                color: colors.danger,
              },
              {
                market: 'aFRR — Automatic Frequency Restoration',
                timescale: '< 5 minutes',
                mechanism: 'Asymmetric upward/downward bids. Activated automatically by TSO. Capacity + energy payment.',
                value: '€5–12/MW/hr + activation',
                color: colors.accent,
              },
              {
                market: 'Day-Ahead Energy (EPEX)',
                timescale: 'Hourly (D-1)',
                mechanism: 'Charge batteries when prices are negative or very low. Discharge at evening peak. Pure arbitrage.',
                value: 'Spread: €20–80/MWh',
                color: colors.primary,
              },
              {
                market: 'Intraday Continuous (ID)',
                timescale: 'Real-time (D-0)',
                mechanism: 'Fine-tune positions as forecasts update. Exploit price spikes from unexpected generation shortfall.',
                value: 'Spread: €15–200+/MWh',
                color: colors.success,
              },
            ].map(item => (
              <div
                key={item.market}
                style={{
                  background: colors.surface,
                  border: `1px solid ${item.color}25`,
                  borderRadius: '8px',
                  padding: '12px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                }}
              >
                <div style={{ width: '160px', flexShrink: 0 }}>
                  <T.StatMd color={item.color} style={{ fontSize: '15px' }}>{item.timescale}</T.StatMd>
                </div>
                <div style={{ flex: 1 }}>
                  <T.Label color={item.color}>{item.market}</T.Label>
                  <T.Body color={colors.textMuted} style={{ marginBottom: 0, fontSize: '13px' }}>{item.mechanism}</T.Body>
                </div>
                <div
                  style={{
                    background: `${item.color}12`,
                    border: `1px solid ${item.color}25`,
                    borderRadius: '8px',
                    padding: '6px 12px',
                    textAlign: 'right',
                    flexShrink: 0,
                  }}
                >
                  <T.Label color={item.color}>{item.value}</T.Label>
                </div>
              </div>
            ))}
          </div>

          <T.Cap color={colors.textDim} style={{ marginTop: '8px' }}>
            Indicative market prices — EPEX SPOT, ENTSO-E PICASSO, BNetzA 2024. Stacking multiple
            products is permitted and maximises asset utilisation.
          </T.Cap>
        </div>
        <Notes>
          For the finance and industry professionals in the room: this is the business model.
          FCR and aFRR reward the speed and reliability of response — this is where batteries excel.
          Day-ahead and intraday reward price prediction and flexible dispatch.
          A well-managed VPP stack participates in all four simultaneously, selecting the highest-value
          use of each unit of battery capacity hour by hour.
          The total addressable market for ancillary services in Europe is estimated at €8–12B annually.
        </Notes>
      </Slide>

      {/* ══════════════════════════════════════════════════════
          SLIDE 11 — Scale stats
      ══════════════════════════════════════════════════════ */}
      <Slide backgroundColor={bg} padding={SLIDE_PAD}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <T.Label color={colors.primary}>Fleet Scale</T.Label>
          <T.Title>The Numbers Behind Europe's Largest VPP</T.Title>
          <T.Lead>
            Scale is what transforms a pilot into infrastructure. At 150,000+ homes, the Flexa fleet
            is large enough to be a meaningful balancing resource for the German TSO.
            Here is what that looks like in numbers.
          </T.Lead>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px', marginTop: '12px' }}>
            <StatCard n="150,000+" label="Enrolled homes" color={colors.primary} sub="Germany, growing" />
            <StatCard n="500+ MW" label="Dispatchable battery capacity" color={colors.success} sub="FCR / aFRR eligible" />
            <StatCard n="200 ms" label="Fleet-wide response time" color={colors.danger} sub="Grid frequency events" />
            <StatCard n="1.3 GWh" label="Total usable energy storage" color={colors.accent} sub="Across enrolled fleet" />
            <StatCard n="20 s" label="Telemetry interval per device" color={colors.secondary} sub="Protobuf · MQTT · EMQX" />
            <StatCard n="€8–12B" label="European ancillary services TAM" color={colors.textMuted} sub="Annual, ACER 2024 est." />
          </div>

          <Divider />

          <T.Lead color={colors.textMuted} style={{ marginTop: '8px', fontStyle: 'italic', fontSize: '14px' }}>
            "The cheapest megawatt is the one you never have to generate." At full European scale,
            distributed VPPs could displace €6.5B/yr of gas peaker capacity payments (ACER MMR 2024).
          </T.Lead>
        </div>
        <Notes>
          Put 500 MW in context for policymakers: that is roughly the output of a medium-sized gas peaker plant.
          But this capacity can respond in 200 milliseconds — a peaker takes 10–30 minutes to fire up.
          And it is already paid for — the hardware sits in people's homes.
          The only incremental cost is the software platform.
          This is why the economics are so compelling for grid operators and investors alike.
        </Notes>
      </Slide>

      {/* ══════════════════════════════════════════════════════
          SLIDE 12 — European opportunity
      ══════════════════════════════════════════════════════ */}
      <Slide backgroundColor={bg} padding={SLIDE_PAD}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <T.Label color={colors.secondary}>European Opportunity</T.Label>
          <T.Title color={colors.secondary}>Why This Model Scales Across Europe</T.Title>
          <T.Lead>
            The physics of the European grid are the same everywhere. The economics of solar and batteries
            are converging across markets. The regulatory framework is being harmonised under EU law.
            The Flexa model is not a German curiosity — it is a blueprint.
          </T.Lead>

          <div style={{ display: 'flex', gap: '10px', flex: 1, marginTop: '10px', alignItems: 'flex-start' }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <T.Label color={colors.secondary}>Market drivers</T.Label>
              {[
                { point: 'Solar and battery installation rates are accelerating in every EU market', color: colors.accent },
                { point: 'EU EMD Regulation 2024 mandates flexibility frameworks across all 27 member states', color: colors.primary },
                { point: 'REPowerEU targets 45% renewable share by 2030 — flexibility is load-bearing', color: colors.success },
                { point: 'Rising grid congestion costs incentivise DSOs to procure local flexibility instead of building', color: colors.danger },
                { point: 'Vehicle-to-Grid (V2G) adds 10s of GWh of new storage as EV adoption grows', color: colors.secondary },
              ].map(item => (
                <div
                  key={item.point}
                  style={{
                    display: 'flex',
                    gap: '10px',
                    alignItems: 'flex-start',
                  }}
                >
                  <div
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: item.color,
                      marginTop: '5px',
                      flexShrink: 0,
                    }}
                  />
                  <T.Body color={colors.textMuted} style={{ marginBottom: 0 }}>{item.point}</T.Body>
                </div>
              ))}
            </div>

            <div
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
              }}
            >
              <T.Label color={colors.secondary}>Indicative national markets</T.Label>
              {[
                { country: 'Netherlands', detail: 'High solar density, congestion crisis in Noord-Holland. DSOs actively procuring local flexibility.', color: colors.primary },
                { country: 'Austria', detail: 'Strong battery incentives (€600/kWh subsidy). Alpine hydro backstop creates ideal VPP conditions.', color: colors.success },
                { country: 'Italy', detail: 'UVAM framework already supports aggregated flexibility. 3 GW of DSO flexibility capacity targeted by 2026.', color: colors.accent },
                { country: 'Spain', detail: 'Post-April 2025 blackout: government mandated 6 GW of additional flexibility by 2027. VPP pathway included.', color: colors.danger },
                { country: 'Poland', detail: 'Rapid solar growth (+6 GW in 2024) outpacing grid investment. DSR market being established.', color: colors.secondary },
              ].map(item => (
                <div
                  key={item.country}
                  style={{
                    background: colors.surface,
                    border: `1px solid ${item.color}20`,
                    borderRadius: '8px',
                    padding: '10px 14px',
                  }}
                >
                  <T.Label color={item.color}>{item.country}</T.Label>
                  <T.Body color={colors.textMuted} style={{ marginBottom: 0, fontSize: '13px' }}>{item.detail}</T.Body>
                </div>
              ))}
            </div>
          </div>
        </div>
        <Notes>
          For the finance and startup audience: this is a market in formation.
          The regulatory frameworks are being written now.
          The companies that establish VPP platforms in the next 2–3 years will own the
          flexibility market for a decade.
          The parallel from telecoms: mobile virtual network operators (MVNOs) aggregated
          consumer connectivity on top of infrastructure they did not own.
          VPP operators do the same with energy assets.
          Capital flows here: asset financing, software platforms, balance-of-plant, forecasting.
        </Notes>
      </Slide>

      {/* ══════════════════════════════════════════════════════
          SLIDE 13 — Thank you
      ══════════════════════════════════════════════════════ */}
      <Slide backgroundColor={bg} padding="0">
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          <ThankYouBackground width={1366} height={768} />

          {/* Radial overlay so text is legible */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: `radial-gradient(ellipse 55% 55% at center, ${colors.bg}ee 0%, ${colors.bg}aa 45%, transparent 75%)`,
            }}
          />

          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              textAlign: 'center',
              zIndex: 10,
              padding: SLIDE_PAD,
            }}
          >
            <T.Label color={colors.primary}>TEB Forum Vienna 2026</T.Label>

            <div
              style={{
                fontSize: '52px',
                fontWeight: 800,
                fontFamily: '"Inter", system-ui, sans-serif',
                color: colors.primary,
                textShadow: `0 0 60px ${colors.primary}30`,
                lineHeight: 1.1,
                marginTop: '16px',
                marginBottom: '12px',
              }}
            >
              Thank You
            </div>

            <div
              style={{
                fontSize: '18px',
                fontFamily: '"Inter", system-ui, sans-serif',
                color: colors.textMuted,
                marginBottom: '6px',
              }}
            >
              The grid is changing. Flexibility is the answer.
            </div>
            <div
              style={{
                fontSize: '16px',
                fontFamily: '"Inter", system-ui, sans-serif',
                color: colors.textDim,
                marginBottom: '32px',
              }}
            >
              <span style={{ color: colors.primary, fontWeight: 600 }}>Flexa</span>
              {' '}—{' '}
              <span style={{ color: colors.success, fontWeight: 600 }}>Enpal × Entrix</span>
              {' '}— Europe's Largest Virtual Power Plant
            </div>

            <div
              style={{
                display: 'flex',
                gap: '10px',
                justifyContent: 'center',
                flexWrap: 'wrap',
              }}
            >
              <Tag color={colors.primary}>flexa.energy</Tag>
              <Tag color={colors.success}>enpal.de</Tag>
              <Tag color={colors.accent}>entrix.energy</Tag>
            </div>

            <div
              style={{
                position: 'absolute',
                bottom: '28px',
                left: 0,
                right: 0,
                display: 'flex',
                justifyContent: 'center',
                gap: '24px',
              }}
            >
              {[
                { label: 'Flexibility', value: '500+ MW', color: colors.primary },
                { label: 'Homes enrolled', value: '150,000+', color: colors.success },
                { label: 'Response time', value: '200 ms', color: colors.danger },
              ].map(item => (
                <div key={item.label} style={{ textAlign: 'center' }}>
                  <div
                    style={{
                      fontSize: '22px',
                      fontWeight: 700,
                      fontFamily: '"Inter", system-ui, sans-serif',
                      color: item.color,
                    }}
                  >
                    {item.value}
                  </div>
                  <T.Cap color={colors.textDim}>{item.label}</T.Cap>
                </div>
              ))}
            </div>
          </div>
        </div>
        <Notes>
          Thank you.
          The grid is the largest and most critical distributed system ever built.
          For 70 years we managed it with centralised, inflexible tools.
          The renewable revolution has made that approach obsolete.
          Virtual Power Plants are the new control plane for a decentralised grid —
          aggregating millions of homes into a fast, flexible, resilient energy resource.
          Happy to take questions on architecture, regulation, market design, or investment.
        </Notes>
      </Slide>

    </Deck>
  );
}

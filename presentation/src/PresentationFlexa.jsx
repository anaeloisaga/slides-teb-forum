import React from 'react';
import { Deck, Slide, Notes } from 'spectacle';
import { colors } from './theme';
import AnimatedStat from './components/AnimatedStat';
import ConsumerIcons from './components/ConsumerIcons';
import RenewableGrowthChart from './components/RenewableGrowthChart';
import VPPArchitecture from './components/VPPArchitecture';
import ResponseTimeline from './components/ResponseTimeline';
import GridFlowDemo from './components/GridFlowDemo';
import DemandResponseDemo from './components/DemandResponseDemo';
import ThankYouBackground from './components/ThankYouBackground';
import GridBackground from './components/GridBackground';

// ─── Constants ────────────────────────────────────────────────────────────────
const SLIDE_PAD = '40px 56px';
const bg = colors.bg;
const TOTAL = 8;

// ─── Type scale ───────────────────────────────────────────────────────────────
const font = 'Inter, system-ui, sans-serif';
const mono = '"JetBrains Mono", monospace';

const T = {
  Statement: ({ children, color = colors.text, size = 42 }) => (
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
};

// ─── Layout helpers ───────────────────────────────────────────────────────────
const Row = ({ children, gap = 20, style = {} }) => (
  <div style={{ display: 'flex', gap, ...style }}>{children}</div>
);
const Col = ({ children, flex = 1, gap = 10, style = {} }) => (
  <div style={{ display: 'flex', flexDirection: 'column', flex, gap, ...style }}>{children}</div>
);
const Rule = ({ color = colors.surfaceLight, my = 12 }) => (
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

// ─── Slide template ───────────────────────────────────────────────────────────
const slideTemplate = ({ slideNumber }) => (
  <div style={{ position: 'absolute', bottom: 12, right: 20,
    display: 'flex', gap: 10, alignItems: 'center',
    fontFamily: mono, fontSize: 10, color: colors.textDim, letterSpacing: '0.07em' }}>
    <span>FLEXA · TEB FORUM VIENNA 2026</span>
    <span>{slideNumber} / {TOTAL}</span>
  </div>
);

const spectacleTheme = {
  colors: { primary: colors.text, secondary: colors.textMuted, tertiary: colors.primary },
  fonts: { header: font, text: font },
};

// ─────────────────────────────────────────────────────────────────────────────
export default function PresentationFlexa() {
  return (
    <Deck theme={spectacleTheme} template={slideTemplate}>

      {/* ════════════════════════════════════════════════════
          1 · THE CLAIM
      ════════════════════════════════════════════════════ */}
      <Slide backgroundColor={bg} padding="0">
        <div style={{ position: 'relative', width: '100%', height: '100%',
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
          alignItems: 'center', textAlign: 'center' }}>

          <GridBackground opacity={0.07} />

          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
            background: `radial-gradient(ellipse 70% 60% at 50% 40%, ${colors.surface}cc 0%, transparent 80%)` }} />

          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2,
            background: `linear-gradient(90deg, transparent, ${colors.primary}, transparent)` }} />

          <div style={{ position: 'absolute', top: 22, left: 0, right: 0, textAlign: 'center' }}>
            <T.Label>The Flexa VPP &nbsp;·&nbsp; TEB Forum Vienna 2026</T.Label>
          </div>

          <Col gap={24} style={{ alignItems: 'center', maxWidth: 860, position: 'relative', zIndex: 1 }}>
            <div style={{ padding: '5px 14px', borderRadius: 20,
              background: `${colors.primary}12`, border: `1px solid ${colors.primary}30` }}>
              <T.Label color={colors.primary}>From passive consumers to active market participants</T.Label>
            </div>

            <T.Statement size={38}>
              "Every home with solar, a battery, or an EV
            </T.Statement>
            <T.Statement size={38}>
              is sitting on untapped energy market value.
            </T.Statement>
            <T.Statement size={38} color={colors.accent}>
              Most of the industry is leaving it on the table."
            </T.Statement>

            <div style={{ width: 64, height: 2, borderRadius: 1, background: `${colors.primary}60` }} />

            <T.Cap color={colors.textDim} style={{ letterSpacing: '0.06em' }}>Flexa · Enpal Group</T.Cap>
          </Col>
        </div>
        <Notes>No warm-up. Start with the thesis. This is the claim we're going to prove in the next 13 minutes.</Notes>
      </Slide>

      {/* ════════════════════════════════════════════════════
          2 · THE ASSET REVOLUTION
      ════════════════════════════════════════════════════ */}
      <Slide backgroundColor={bg} padding={SLIDE_PAD}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <T.Label>Slide 2 of 8</T.Label>
          <T.Title color={colors.text}>The asset revolution is already here</T.Title>
          <Rule />

          <Row gap={32} style={{ flex: 1, minHeight: 0, alignItems: 'stretch' }}>
            <Col flex={1} gap={10}>
              <T.Lead color={colors.textMuted}>Residential energy assets have exploded across Europe. Germany alone:</T.Lead>
              <Row gap={10}>
                <AnimatedStat target="100+" label="GW installed solar PV" color={colors.accent} delay={0} duration={1200} />
                <AnimatedStat target="3.3M" label="Home batteries (2024)" color={colors.success} delay={300} duration={1000} />
              </Row>
              <Row gap={10}>
                <AnimatedStat target="1.4M+" label="Electric vehicles" color={colors.primary} delay={600} duration={1100} />
                <AnimatedStat target="200K+" label="Enpal homes (solar+battery)" color={colors.primary} delay={900} duration={1000} />
              </Row>
              <div style={{ marginTop: 'auto', padding: '14px 16px', borderRadius: 10,
                background: `${colors.accent}10`, border: `1px solid ${colors.accent}30` }}>
                <T.Body color={colors.text} style={{ margin: 0, fontWeight: 600, fontSize: 15 }}>
                  The question isn't whether the hardware exists. It does.
                </T.Body>
                <T.Cap style={{ marginTop: 4 }}>The question is: what are we doing with it?</T.Cap>
              </div>
            </Col>

            <div style={{ width: 1, background: colors.surfaceLight, flexShrink: 0 }} />

            <Col flex={1} gap={8}>
              <T.Lead color={colors.text} style={{ margin: 0 }}>
                But the way we think about them hasn't changed.
              </T.Lead>
              <T.Body>
                Still treated as consumption devices. Charge when convenient. Export when full.{' '}
                <T.Em color={colors.textMuted}>Passive by default.</T.Em>
              </T.Body>
              <div style={{ flex: 1, minHeight: 0 }}>
                <ConsumerIcons />
              </div>
            </Col>
          </Row>
        </div>
        <Notes>Set up the contrast: the hardware exists at scale, but the software and market access haven't followed. Let the animated icons draw in while you speak.</Notes>
      </Slide>

      {/* ════════════════════════════════════════════════════
          3 · PHYSICAL OPTIMIZATION — FLOOR VS CEILING
      ════════════════════════════════════════════════════ */}
      <Slide backgroundColor={bg} padding={SLIDE_PAD}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <T.Label>Slide 3 of 8</T.Label>
          <T.Title color={colors.text}>The industry's answer: physical optimization</T.Title>
          <Rule />

          <Row gap={24} style={{ flex: 1, minHeight: 0 }}>
            <Col flex={1.1} gap={10} style={{ minWidth: 0 }}>
              <div style={{ display: 'inline-flex', padding: '5px 12px', borderRadius: 6,
                background: `${colors.textDim}15`, border: `1px solid ${colors.textDim}30`, alignSelf: 'flex-start' }}>
                <T.Label color={colors.textDim}>The standard playbook</T.Label>
              </div>
              <T.Body color={colors.text} style={{ fontWeight: 500, margin: 0 }}>
                Shift load away from peaks. Don't overload the transformer. Charge when solar is high.
              </T.Body>
              <div style={{ flex: 1, minHeight: 0 }}>
                <RenewableGrowthChart width={570} height={270} />
              </div>
              <div style={{ padding: '12px 14px', borderRadius: 10, flexShrink: 0,
                background: `${colors.textDim}10`, border: `1px solid ${colors.textDim}25` }}>
                <div style={{ fontSize: 19, fontWeight: 800, color: colors.textMuted, fontFamily: mono, marginBottom: 4 }}>
                  The floor.
                </div>
                <T.Cap>Physical optimization solves a local problem. Most VPP players stop here.</T.Cap>
              </div>
            </Col>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center',
              justifyContent: 'center', gap: 8, flexShrink: 0 }}>
              <div style={{ width: 1, flex: 1, background: colors.surfaceLight }} />
              <div style={{ fontSize: 18, color: colors.textDim }}>→</div>
              <div style={{ width: 1, flex: 1, background: colors.surfaceLight }} />
            </div>

            <Col flex={1} gap={12}>
              <div style={{ display: 'inline-flex', padding: '5px 12px', borderRadius: 6,
                background: `${colors.accent}15`, border: `1px solid ${colors.accent}35`, alignSelf: 'flex-start' }}>
                <T.Label color={colors.accent}>The open question</T.Label>
              </div>
              <T.Lead color={colors.text}>What is this asset actually worth on the open market?</T.Lead>
              {[
                'What would a trader pay for guaranteed, dispatchable flexibility at 14:00 tomorrow?',
                'What happens when you aggregate 100,000 homes and bid them into the day-ahead market as a single asset?',
                'How much value are we leaving on the table by never asking these questions?',
              ].map((q, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <span style={{ color: colors.accent, fontFamily: mono, fontSize: 13, marginTop: 2, flexShrink: 0 }}>?</span>
                  <T.Body style={{ margin: 0 }}>{q}</T.Body>
                </div>
              ))}
              <div style={{ flex: 1 }} />
              <div style={{ padding: '14px 16px', borderRadius: 10,
                background: `${colors.accent}10`, border: `1px solid ${colors.accent}30` }}>
                <div style={{ fontSize: 19, fontWeight: 800, color: colors.accent, fontFamily: mono, marginBottom: 4 }}>
                  Not the ceiling.
                </div>
                <T.Cap>That's where Flexa starts.</T.Cap>
              </div>
            </Col>
          </Row>
        </div>
        <Notes>The chart shows the renewable growth that made physical optimization necessary — but the problem keeps growing. The contrast is the slide: optimization is the floor, market participation is the ceiling.</Notes>
      </Slide>

      {/* ════════════════════════════════════════════════════
          4 · THE FLEXA THESIS
      ════════════════════════════════════════════════════ */}
      <Slide backgroundColor={bg} padding={SLIDE_PAD}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <T.Label>Slide 4 of 8</T.Label>
          <T.Title color={colors.primary}>The Flexa thesis: market access is the real value</T.Title>
          <Rule />

          <Row gap={24} style={{ flex: 1, minHeight: 0 }}>
            <Col flex={1.4} gap={8} style={{ minWidth: 0 }}>
              <T.Body color={colors.text} style={{ fontWeight: 500, margin: 0, fontSize: 15 }}>
                The biggest value unlock for residential assets isn't smarter charging schedules —
                <T.Em color={colors.primary}> it's market participation.</T.Em>
              </T.Body>
              <div style={{ flex: 1, minHeight: 0, borderRadius: 10, overflow: 'hidden',
                border: `1px solid ${colors.surfaceLight}` }}>
                <VPPArchitecture />
              </div>
            </Col>

            <Col flex={1} gap={10}>
              <T.Label color={colors.textDim}>What the market offers</T.Label>
              {[
                {
                  market: 'Day-Ahead Market',
                  desc: 'Bid aggregated capacity 24 hours out. Predictable revenue, low execution risk.',
                  color: colors.primary,
                },
                {
                  market: 'Intraday Market',
                  desc: '15-minute granularity. React to real-time imbalances. Higher prices, higher precision required.',
                  color: colors.accent,
                },
                {
                  market: 'FCR / aFRR',
                  desc: 'Frequency regulation — fastest-paying grid service. Reserved for reliable participants.',
                  color: colors.success,
                },
              ].map(m => (
                <Card key={m.market} accent={m.color}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: m.color, marginBottom: 5, fontFamily: font }}>{m.market}</div>
                  <T.Body style={{ margin: 0, fontSize: 13 }}>{m.desc}</T.Body>
                </Card>
              ))}
              <div style={{ padding: '12px 14px', borderRadius: 10,
                background: `${colors.success}10`, border: `1px solid ${colors.success}30` }}>
                <T.Body color={colors.success} style={{ margin: 0, fontWeight: 600, fontSize: 13 }}>
                  In Germany, no one else is doing this at the residential scale.
                </T.Body>
              </div>
            </Col>
          </Row>
        </div>
        <Notes>Watch the architecture diagram animate — the live data flow from market to homes is the thesis made visual. Market → Entrix → Flexa → Enpal → Homes.</Notes>
      </Slide>

      {/* ════════════════════════════════════════════════════
          5 · THREE HARD PROBLEMS
      ════════════════════════════════════════════════════ */}
      <Slide backgroundColor={bg} padding={SLIDE_PAD}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <T.Label>Slide 5 of 8</T.Label>
          <T.Title color={colors.text}>The three hard problems</T.Title>
          <T.Lead style={{ margin: '0 0 8px' }}>Getting there requires solving three things simultaneously. Each one is a reason most players stop at the physical layer.</T.Lead>
          <Rule my={8} />

          <Row gap={14} style={{ flex: 1, minHeight: 0 }}>
            {[
              {
                n: 1, color: colors.primary,
                title: 'Trust and UX',
                body: 'Customers have to opt in — and stay in. The system must deliver: car charged, battery ready, benefit visible. Churn kills aggregation.',
                hard: 'Invisible when it works. Rewarding when it delivers.',
              },
              {
                n: 2, color: colors.accent,
                title: 'Aggregation at scale',
                body: "One home battery is noise. A hundred thousand is a dispatchable asset. The platform must coordinate across hardware, grid zones, and consumption patterns in real time.",
                hard: "90% reliability isn't a market participant. It's a liability.",
              },
              {
                n: 3, color: colors.success,
                title: 'Regulatory navigation',
                body: "Germany's flexibility framework — §14a, balancing responsibility, DSO coordination — is among the most complex in Europe. Building on it creates durable advantage.",
                hard: 'Compliance is the moat. Shortcuts break at scale.',
              },
            ].map(p => (
              <Col key={p.n} flex={1} gap={8}>
                <Row gap={8} style={{ alignItems: 'center' }}>
                  <NumBadge n={p.n} color={p.color} />
                  <div style={{ fontSize: 15, fontWeight: 700, color: colors.text, fontFamily: font }}>{p.title}</div>
                </Row>
                <div style={{ flex: 1, background: colors.surface, border: `1px solid ${p.color}25`,
                  borderRadius: 10, padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <T.Body style={{ margin: 0 }}>{p.body}</T.Body>
                  <Rule color={`${p.color}25`} my={0} />
                  <div style={{ display: 'flex', gap: 6, alignItems: 'flex-start' }}>
                    <span style={{ color: p.color, fontFamily: mono, fontSize: 12, flexShrink: 0, marginTop: 1 }}>↳</span>
                    <T.Cap color={p.color}>{p.hard}</T.Cap>
                  </div>
                </div>
              </Col>
            ))}
          </Row>

          <div style={{ marginTop: 10, flexShrink: 0 }}>
            <T.Label color={colors.textDim} style={{ marginBottom: 4 }}>Why speed matters: response time by source</T.Label>
            <ResponseTimeline width={1238} height={80} />
          </div>
        </div>
        <Notes>The timeline reinforces problem 2: 140ms battery response is physically impossible for any other source. That's the edge. Spend time on each card.</Notes>
      </Slide>

      {/* ════════════════════════════════════════════════════
          6 · WHAT THIS LOOKS LIKE IN PRACTICE
      ════════════════════════════════════════════════════ */}
      <Slide backgroundColor={bg} padding={SLIDE_PAD}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <Row gap={24} style={{ alignItems: 'flex-start', flexShrink: 0 }}>
            <Col flex={1} gap={2}>
              <T.Label>Slide 6 of 8</T.Label>
              <T.Title color={colors.primary}>What this looks like in practice</T.Title>
            </Col>
            <T.Body color={colors.textDim} style={{ margin: 0, textAlign: 'right', fontSize: 13, paddingTop: 18, flex: 1 }}>
              Generator trips → frequency drops →{' '}
              <T.Em color={colors.success}>distributed assets respond in milliseconds</T.Em>
            </T.Body>
          </Row>
          <Rule my={8} />

          <div style={{ flex: 1, minHeight: 0 }}>
            <DemandResponseDemo width={1238} height={500} />
          </div>

          <div style={{ flexShrink: 0, display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
            <T.Cap>Same hardware. Different software. Completely different outcome.</T.Cap>
            <T.Cap color={colors.primary}>Flexa · Enpal fleet — Germany</T.Cap>
          </div>
        </div>
        <Notes>Let the demo run — don't talk over it. Point at the device grid responding in waves as frequency recovers.</Notes>
      </Slide>

      {/* ════════════════════════════════════════════════════
          7 · WHY THIS MATTERS FOR EUROPE
      ════════════════════════════════════════════════════ */}
      <Slide backgroundColor={bg} padding={SLIDE_PAD}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <T.Label>Slide 7 of 8</T.Label>
          <T.Title color={colors.text}>Why this matters for Europe</T.Title>
          <Rule />

          <Row gap={24} style={{ flex: 1, minHeight: 0 }}>
            <Col flex={1} gap={12} style={{ minWidth: 0 }}>
              <div style={{ display: 'inline-flex', padding: '4px 10px', borderRadius: 6,
                background: `${colors.primary}12`, border: `1px solid ${colors.primary}30`, alignSelf: 'flex-start' }}>
                <T.Label color={colors.primary}>Germany — the test case</T.Label>
              </div>
              {[
                '59% renewable share in 2024 — highest in Europe, still growing.',
                'Most complex flexibility framework: §14a, balancing groups, DSO coordination.',
                'Most advanced EV + home battery market on the continent.',
                'Most sophisticated market participants — trading desks, aggregators, utilities.',
              ].map((p, i) => (
                <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                  <span style={{ color: colors.primary, fontFamily: mono, fontSize: 12, marginTop: 2, flexShrink: 0 }}>→</span>
                  <T.Body style={{ margin: 0 }}>{p}</T.Body>
                </div>
              ))}
              <div style={{ padding: '10px 14px', borderRadius: 8,
                background: `${colors.primary}10`, border: `1px solid ${colors.primary}25` }}>
                <T.Body color={colors.primary} style={{ margin: 0, fontWeight: 600 }}>
                  If it works here, the model travels.
                </T.Body>
              </div>
              <Rule color={colors.surfaceLight} my={4} />
              <div style={{ display: 'inline-flex', padding: '4px 10px', borderRadius: 6,
                background: `${colors.accent}12`, border: `1px solid ${colors.accent}30`, alignSelf: 'flex-start' }}>
                <T.Label color={colors.accent}>CEE — the next chapter</T.Label>
              </div>
              <T.Body>Poland, Czech Republic, Romania — assets arriving, flexibility frameworks being written now. The question is whether the software will be ready.</T.Body>
              <div style={{ padding: '10px 14px', borderRadius: 8, marginTop: 'auto',
                background: `${colors.accent}10`, border: `1px solid ${colors.accent}25` }}>
                <T.Body color={colors.text} style={{ margin: 0, fontWeight: 600, fontSize: 13 }}>
                  The residential asset layer is Europe's most underleveraged grid resource.
                </T.Body>
              </div>
            </Col>

            <div style={{ width: 1, background: colors.surfaceLight, flexShrink: 0 }} />

            <Col flex={1.1} gap={0} style={{ minWidth: 0 }}>
              <div style={{ flex: 1, minHeight: 0 }}>
                <GridFlowDemo />
              </div>
            </Col>
          </Row>
        </div>
        <Notes>Germany is the proof of concept. The GridFlowDemo on the right shows the EU interconnected grid — this is what's at stake.</Notes>
      </Slide>

      {/* ════════════════════════════════════════════════════
          8 · CLOSE
      ════════════════════════════════════════════════════ */}
      <Slide backgroundColor={bg} padding="0">
        <div style={{ position: 'relative', width: '100%', height: '100%',
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
          alignItems: 'center', textAlign: 'center' }}>

          <ThankYouBackground width={1366} height={768} />

          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
            background: `radial-gradient(ellipse 70% 60% at 50% 50%, ${colors.bg}aa 0%, ${colors.bg}dd 100%)` }} />

          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 2,
            background: `linear-gradient(90deg, transparent, ${colors.primary}, transparent)` }} />

          <Col gap={28} style={{ alignItems: 'center', maxWidth: 900, position: 'relative', zIndex: 1 }}>
            <T.Statement size={36} color={colors.textMuted}>
              "Consumers didn't become infrastructure.
            </T.Statement>
            <T.Statement size={36} color={colors.text}>
              They already were.
            </T.Statement>
            <T.Statement size={36} color={colors.primary}>
              We just hadn't built the software to prove it."
            </T.Statement>
            <div style={{ width: 64, height: 2, borderRadius: 1, background: colors.surfaceLight }} />
            <div style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
              <T.Cap>Flexa · Enpal Group</T.Cap>
              <div style={{ width: 1, height: 14, background: colors.surfaceLight }} />
              <T.Cap>flexa.energy</T.Cap>
              <div style={{ width: 1, height: 14, background: colors.surfaceLight }} />
              <T.Cap>TEB Forum Vienna 2026</T.Cap>
            </div>
          </Col>
        </div>
        <Notes>One clean line. Let it land. Don't add anything.</Notes>
      </Slide>

    </Deck>
  );
}

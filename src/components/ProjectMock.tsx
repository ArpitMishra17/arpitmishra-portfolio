// Stand-in page previews drawn in CSS (see .pm-* in index.css). Swap a project's
// `shot` for a real screenshot in Projects.tsx and these are never rendered.

const Card = ({ list }: { list?: boolean }) => (
  <div className={`pm-card${list ? ' lst' : ''}`}>
    <i />
    <b />
    <b className="sm" />
  </div>
)

const Cards = ({ n, list }: { n: number; list?: boolean }) => (
  <div className="pm-grid" style={n === 2 ? { gridTemplateColumns: '1fr 1fr' } : undefined}>
    {Array.from({ length: n }, (_, i) => (
      <Card key={i} list={list} />
    ))}
  </div>
)

const Row = () => (
  <div className="pm-row">
    <i />
    <b />
    <u />
  </div>
)

const Nav = ({ links = 3 }: { links?: number }) => (
  <div className="pm-nav">
    <i />
    {Array.from({ length: links }, (_, i) => (
      <b key={i} />
    ))}
    <s />
  </div>
)

const Pin = ({ x, y }: { x: number; y: number }) => <i className="pm-pin" style={{ left: `${x}%`, top: `${y}%` }} />

const WAVE = [3, 6, 9, 5, 11, 7, 3, 8, 12, 6, 4, 9, 5, 3]

const mocks = [
  // CareerWiki: search + a wall of career cards
  () => (
    <>
      <Nav />
      <div className="pm-hero">
        <div className="pm-h1" />
        <div className="pm-h1 s" />
        <div className="pm-p w50" />
        <div className="pm-srch" />
      </div>
      <Cards n={3} />
      <Cards n={3} />
      <Cards n={3} />
    </>
  ),
  // PropChain: listings map, cards and the agent chat
  () => (
    <>
      <Nav />
      <div className="pm-hero">
        <div className="pm-h1 s" />
        <div className="pm-p w70" />
        <div className="pm-p w50" />
      </div>
      <div className="pm-map">
        <Pin x={22} y={40} />
        <Pin x={55} y={62} />
        <Pin x={74} y={30} />
      </div>
      <Cards n={3} list />
      <div className="pm-chat">
        <div className="pm-bub" />
        <div className="pm-bub me" />
        <div className="pm-bub" />
      </div>
    </>
  ),
  // RideMates: route on a map, then a list of rides
  () => (
    <>
      <Nav links={2} />
      <div className="pm-hero">
        <div className="pm-h1 s" />
        <div className="pm-p w50" />
        <div className="pm-btn" />
      </div>
      <div className="pm-map">
        <Pin x={18} y={68} />
        <Pin x={70} y={28} />
        <em className="pm-route" />
      </div>
      <Row />
      <Row />
      <Row />
      <Row />
      <Row />
    </>
  ),
  // Speech to Insights: mic, waveform, results
  () => (
    <>
      <Nav links={2} />
      <div className="pm-mic" />
      <div className="pm-wave">
        {WAVE.map((v, i) => (
          <i key={i} style={{ height: `${v}cqw` }} />
        ))}
      </div>
      <div className="pm-hero" style={{ alignItems: 'center' }}>
        <div className="pm-p w70" />
        <div className="pm-p w50" />
        <div className="pm-p w30" />
      </div>
      <Cards n={2} />
    </>
  ),
]

export default function ProjectMock({ kind }: { kind: number }) {
  return <div className="pm-pg">{mocks[kind]()}</div>
}

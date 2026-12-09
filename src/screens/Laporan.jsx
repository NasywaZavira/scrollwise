import { buildReport } from '../game/reducer.js'

function List({ title, rows, suffix = '×' }) {
  return (
    <section className="card">
      <div className="muted">{title}</div>
      {rows.length === 0 && <p className="muted">None</p>}
      {rows.map(([name, n]) => (
        <div key={name} className="row">
          <span>{name}</span>
          <span className="mono">
            {n}
            {suffix}
          </span>
        </div>
      ))}
    </section>
  )
}

export default function Laporan({ state, dispatch }) {
  const r = buildReport(state)
  return (
    <div className="report">
      <h1>Final report</h1>
      <p className="muted">Recognized and missed tactics, and their ethical impact</p>
      <div className="cols">
        <List title="Recognized tactics" rows={r.recognized} />
        <List title="Missed tactics" rows={r.missed} />
        <section className="card">
          <div className="muted">Ethical impact</div>
          {r.impacts.map((i) => (
            <p key={i.postId}>{i.text}</p>
          ))}
        </section>
      </div>
      <button className="primary" onClick={() => dispatch({ type: 'MULAI' })}>
        Play again
      </button>
    </div>
  )
}

import { buildReport } from '../game/reducer.js'
import { Meters } from '../components/Sidebar.jsx'

function List({ title, rows, bad }) {
  return (
    <section className="card">
      <div className="muted">{title}</div>
      {rows.length === 0 && <p className="muted">None</p>}
      {rows.map(([name, n]) => (
        <div key={name} className="row">
          <span>{name}</span>
          <span className={'mono ' + (bad ? 'bad' : 'good')}>{n}x</span>
        </div>
      ))}
    </section>
  )
}

const sum = (rows) => rows.reduce((a, [, n]) => a + n, 0)

export default function Laporan({ state, dispatch }) {
  const r = buildReport(state)
  const hit = sum(r.recognized)
  const all = hit + sum(r.missed) + sum(r.wrong)
  const acc = all ? Math.round((hit / all) * 100) : 100
  const rating = acc >= 80 ? 'Sharp Curator' : acc >= 50 ? 'Growing Curator' : 'Curator in Training'
  return (
    <div className="report">
      <h1>Final Report</h1>
      <p className="muted">Tactics identified or missed, and their ethical impact</p>
      <section className="card summary">
        <div>
          <div className="muted">Rating</div>
          <div className="big">{rating}</div>
          <div className="muted">
            Tactic score {acc}%
            {sum(r.wrong) > 0 && ` · ${sum(r.wrong)} incorrect selections`}
          </div>
        </div>
        <div className="grow">
          <Meters meters={state.meters} />
        </div>
      </section>
      <div className="cols">
        <List title="Identified tactics" rows={r.recognized} />
        <List title="Missed tactics" rows={r.missed} bad />
        <section className="card">
          <div className="muted">Ethical impact</div>
          {r.impacts.map((i) => (
            <div key={i.postId} className="impact">
              <strong>{i.handle}</strong>
              <p className="muted">{i.text}</p>
            </div>
          ))}
        </section>
      </div>
      <section className="card">
        <div className="muted">Reflection: moderation or censorship?</div>
        <p>
          Removing a post is quick, but it can become censorship when it silences criticism or satire.
          Adding context protects readers while preserving space for discussion. Sometimes, the best
          decision is not to intervene at all.
        </p>
      </section>
      <button className="primary" onClick={() => dispatch({ type: 'MULAI' })}>
        Play again
      </button>
    </div>
  )
}

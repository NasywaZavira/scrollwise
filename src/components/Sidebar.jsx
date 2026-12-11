import { METER_LABELS } from '../data/posts.js'

export function Meters({ meters }) {
  return Object.keys(METER_LABELS).map((k) => (
    <div key={k} className="meter">
      <div className="row">
        <span>{METER_LABELS[k]}</span>
        <span className="mono">{meters[k]}%</span>
      </div>
      <div className="bar">
        <div className={'fill ' + k} style={{ width: meters[k] + '%' }} />
      </div>
    </div>
  ))
}

export default function Sidebar({ meters, adminMessage }) {
  return (
    <aside className="side">
      <section className="card">
        <div className="muted">Meters</div>
        <Meters meters={meters} />
      </section>
      <section className="card">
        <div className="muted">Admin Bot</div>
        <div className="admin">
          <div className="avatar dark">AB</div>
          <span>{adminMessage}</span>
        </div>
      </section>
    </aside>
  )
}

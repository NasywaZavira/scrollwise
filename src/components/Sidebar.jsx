import { METER_LABELS } from '../data/posts.js'

export default function Sidebar({ meters, adminMessage }) {
  return (
    <aside className="side">
      <section className="card">
        <div className="muted">Meters</div>
        {Object.keys(METER_LABELS).map((k) => (
          <div key={k} className="meter">
            <div className="row">
              <span>{METER_LABELS[k]}</span>
              <span className="mono">{meters[k]}%</span>
            </div>
            <div className="bar">
              <div style={{ width: meters[k] + '%' }} />
            </div>
          </div>
        ))}
      </section>
      <section className="card">
        <div className="muted">AdminBot</div>
        <div className="admin">
          <div className="avatar dark">AB</div>
          <span>{adminMessage}</span>
        </div>
      </section>
    </aside>
  )
}

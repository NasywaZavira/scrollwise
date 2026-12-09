import { ACTIONS, METER_LABELS } from '../data/posts.js'

export default function MeterModal({ result, dispatch }) {
  const { before, after, decision } = result
  return (
    <div className="overlay">
      <div className="modal">
        <h2>Meters updated</h2>
        <p className="muted">Decision: {ACTIONS[decision].toLowerCase()}</p>
        {Object.keys(METER_LABELS).map((k) => {
          const d = after[k] - before[k]
          return (
            <div key={k} className="meter">
              <div className="row">
                <span>{METER_LABELS[k]}</span>
                <span className="mono">
                  {before[k]}% → {after[k]}% ({d > 0 ? '+' : ''}
                  {d})
                </span>
              </div>
              <div className="bar">
                <div style={{ width: after[k] + '%' }} />
              </div>
            </div>
          )
        })}
        <button className="primary" onClick={() => dispatch({ type: 'LANJUT' })}>
          Continue
        </button>
      </div>
    </div>
  )
}

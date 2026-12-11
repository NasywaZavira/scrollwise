import { ACTIONS, METER_LABELS, NOTES } from '../data/posts.js'

export default function MeterModal({ result, entry, dispatch }) {
  const { before, after, decision } = result
  const { recognized, missed, wrong } = entry
  const noTrick = !recognized.length && !missed.length && !wrong.length
  return (
    <div className="overlay">
      <div className="modal" role="dialog" aria-modal="true">
        <h2>Meters updated</h2>
        <p className="muted">
          Decision: {ACTIONS[decision].toLowerCase()}. {NOTES[decision]}
        </p>
        {Object.keys(METER_LABELS).map((k) => {
          const d = after[k] - before[k]
          const good = k === 'kekacauan' ? d < 0 : d > 0
          return (
            <div key={k} className="meter">
              <div className="row">
                <span>{METER_LABELS[k]}</span>
                <span className="mono">
                  {before[k]}% → {after[k]}%{' '}
                  <b className={d === 0 ? '' : good ? 'up' : 'down'}>
                    {d > 0 ? '+' : d < 0 ? '−' : '±'}
                    {Math.abs(d)}
                  </b>
                </span>
              </div>
              <div className="bar">
                <div className={'fill ' + k} style={{ width: after[k] + '%' }} />
              </div>
            </div>
          )
        })}
        <div className="feedback">
          {noTrick && <p className="good">✓ This post did not use any of the listed tactics.</p>}
          {recognized.length > 0 && <p className="good">✓ Identified: {recognized.join(', ')}</p>}
          {missed.length > 0 && <p className="bad">✗ Missed: {missed.join(', ')}</p>}
          {wrong.length > 0 && <p className="bad">✗ Incorrectly selected: {wrong.join(', ')}</p>}
        </div>
        <button className="primary" onClick={() => dispatch({ type: 'LANJUT' })}>
          Continue
        </button>
      </div>
    </div>
  )
}

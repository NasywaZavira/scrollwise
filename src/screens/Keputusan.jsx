import Post from '../components/Post.jsx'
import { ACTIONS, TRICKS, TRICK_DESCRIPTIONS } from '../data/posts.js'

export default function Keputusan({ post, state, dispatch }) {
  return (
    <div className="feed">
      <Post post={post} active />
      <section className="card">
        {state.checked.length === 0 && (
          <p className="hint">You have not reviewed this post yet. Checking it first usually leads to a better decision.</p>
        )}
        <div className="muted">Your decision</div>
        <div className="buttons">
          {Object.entries(ACTIONS).map(([key, label]) => (
            <button
              key={key}
              className={state.decision === key ? 'choice on' : 'choice'}
              onClick={() => dispatch({ type: 'PILIH_AKSI', decision: key })}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="muted">Tricks used (optional)</div>
        <div className="buttons">
          {TRICKS.map((t) => (
            <button
              key={t}
              className={state.marked.includes(t) ? 'choice on' : 'choice'}
              onClick={() => dispatch({ type: 'TOGGLE_TRICK', trick: t })}
            >
              <span>{t}</span>
              <small>{TRICK_DESCRIPTIONS[t]}</small>
            </button>
          ))}
        </div>
        <button className="primary" disabled={!state.decision} onClick={() => dispatch({ type: 'KIRIM' })}>
          Submit decision
        </button>
      </section>
    </div>
  )
}

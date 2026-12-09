import Post from '../components/Post.jsx'
import { ACTIONS, TRICKS, TRICK_DESCRIPTIONS } from '../data/posts.js'

export default function Keputusan({ post, state, dispatch }) {
  return (
    <div className="feed">
      <Post post={post} active />
      <section className="card">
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
        <div className="muted">Select any tactics you recognize (optional)</div>
        <div className="buttons">
          {TRICKS.map((t) => (
            <button
              key={t}
              className={state.marked.includes(t) ? 'choice on' : 'choice'}
              onClick={() => dispatch({ type: 'TANDAI_TRIK', trik: t })}
            >
              <span>{t}</span>
              <small>{TRICK_DESCRIPTIONS[t]}</small>
            </button>
          ))}
        </div>
        <button
          className="primary"
          disabled={!state.decision}
          onClick={() => dispatch({ type: 'KIRIM' })}
        >
          Submit decision
        </button>
      </section>
    </div>
  )
}

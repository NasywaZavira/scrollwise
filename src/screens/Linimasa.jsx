import Post from '../components/Post.jsx'
import { ACTIONS } from '../data/posts.js'

export default function Linimasa({ state, dispatch }) {
  const n = state.history.length
  const total = state.posts.length
  return (
    <div className="feed">
      <div className="progress">
        <span className="muted">
          {n} of {total} posts decided
        </span>
        <div className="bar">
          <div className="fill kepercayaan" style={{ width: (n / total) * 100 + '%' }} />
        </div>
        {n > 0 && (
          <button className="link" onClick={() => dispatch({ type: 'LAPORAN' })}>
            {n < total ? 'Finish and view' : 'View'} report ({n} posts)
          </button>
        )}
      </div>
      {state.posts.map((post) => {
        const h = state.history.find((x) => x.postId === post.id)
        return (
          <Post key={post.id} post={post} done={!!h}>
            {h ? (
              <div className="muted">✓ Decision: {ACTIONS[h.decision].toLowerCase()}</div>
            ) : (
              <div className="buttons">
                <button onClick={() => dispatch({ type: 'PERIKSA', id: post.id })}>Review</button>
                <button className="primary" onClick={() => dispatch({ type: 'PUTUSKAN', id: post.id })}>
                  Decide
                </button>
              </div>
            )}
          </Post>
        )
      })}
    </div>
  )
}

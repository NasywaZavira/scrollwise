import Post from '../components/Post.jsx'

export default function Beranda({ sample, dispatch }) {
  return (
    <div className="hero">
      <div>
        <div className="mono muted">A digital literacy game for students</div>
        <h1>Sort through the campus feed before misinformation spreads</h1>
        <p className="lead">
          You are the new curator of the Campus Feed. Review each post, then decide whether to
          leave it, add context, or remove it.
        </p>
        <button className="primary" onClick={() => dispatch({ type: 'MULAI' })}>
          Start playing
        </button>
        <div className="mono muted">Group 1 · Professional Ethics</div>
      </div>
      <Post post={sample} />
    </div>
  )
}

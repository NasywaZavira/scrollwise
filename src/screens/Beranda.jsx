import Post from '../components/Post.jsx'

export default function Beranda({ sample, dispatch }) {
  return (
    <div className="hero">
      <div>
        <div className="mono muted">A digital literacy game for university students</div>
        <h1>Curate the campus feed before misinformation spreads</h1>
        <p className="lead">
          You are the new curator of Campus Feed. Review each post, then decide whether to leave it,
          add context, or remove it.
        </p>
        <ol className="steps">
          <li>Review</li>
          <li>Decide</li>
          <li>Identify tactics</li>
          <li>See the impact</li>
        </ol>
        <button className="primary" onClick={() => dispatch({ type: 'MULAI' })}>
          Start playing
        </button>
        <div className="mono muted">Group 1 · Professional Ethics</div>
      </div>
      <Post post={sample} />
    </div>
  )
}

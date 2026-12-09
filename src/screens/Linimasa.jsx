import Post from '../components/Post.jsx'

export default function Linimasa({ state, dispatch }) {
  return (
    <div className="feed">
      {state.posts.map((post) => {
        const done = state.history.some((h) => h.postId === post.id)
        return (
          <Post key={post.id} post={post} done={done}>
            {done ? (
              <div className="muted">Decision made</div>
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

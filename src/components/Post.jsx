// Post card. `children` is used for the buttons below it.
export default function Post({ post, active, done, children }) {
  const parts = splitHighlights(post.text, post.highlights)
  return (
    <article className={'post' + (active ? ' post-active' : '') + (done ? ' post-done' : '')}>
      <header>
        <div className="avatar">{post.name.slice(0, 2).toUpperCase()}</div>
        <div>
          <strong>{post.name}</strong>
          <div className="muted">
            {post.handle} · {post.age}
          </div>
        </div>
      </header>
      <p>
        {parts.map((p, i) =>
          p.hl ? (
            <mark key={i}>{p.text}</mark>
          ) : (
            <span key={i}>{p.text}</span>
          ),
        )}
      </p>
      {post.image && <div className="image">{post.image}</div>}
      <div className="mono muted">
        {post.replies} replies · {post.reposts} reposts
      </div>
      {children}
    </article>
  )
}

function splitHighlights(text, highlights) {
  let parts = [{ text, hl: false }]
  for (const h of highlights) {
    parts = parts.flatMap((p) => {
      if (p.hl) return [p]
      const i = p.text.indexOf(h)
      if (i < 0) return [p]
      return [
        { text: p.text.slice(0, i), hl: false },
        { text: h, hl: true },
        { text: p.text.slice(i + h.length), hl: false },
      ]
    })
  }
  return parts
}

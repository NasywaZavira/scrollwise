import { useState } from 'react'
export function PostImage({ image, small }) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <div className={small ? 'thumb img-fallback' : 'image img-fallback'}>
        <span className="muted">Image unavailable</span>
      </div>
    )
  }
  const img = (
    <img
      className={small ? 'thumb' : ''}
      src={image.src}
      alt={image.alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  )
  const label = <span className="cap">AI-generated image</span>
  if (small) {
    return (
      <div className="thumb-wrap">
        {img}
        {label}
      </div>
    )
  }
  return (
    <div className="image">
      {img}
      {label}
    </div>
  )
}

export default function Post({ post, active, done, children }) {
  const parts = splitHighlights(post.text, post.highlights)
  return (
    <article className={'post' + (active ? ' post-active' : '') + (done ? ' post-done' : '')}>
      <header>
        <div className="avatar">{post.name.slice(0, 2).toUpperCase()}</div>
        <div className="who">
          <strong>
            {post.name}
          </strong>
          <div className="muted">
            {post.handle} · {post.age}
          </div>
        </div>
      </header>
      <p>
        {parts.map((p, i) => (p.hl ? <mark key={i}>{p.text}</mark> : <span key={i}>{p.text}</span>))}
      </p>
      {post.image && <PostImage image={post.image} />}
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

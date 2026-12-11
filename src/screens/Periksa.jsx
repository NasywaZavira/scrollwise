import { useState } from 'react'
import Post, { PostImage } from '../components/Post.jsx'

const TABS = ['Source', 'Date', 'Account', 'Image']
const TITLES = {
  Source: 'Source check',
  Date: 'Post date',
  Account: 'Account profile',
  Image: 'Reverse image search',
}

function Mark({ text }) {
  return text.split(/\*\*(.+?)\*\*/).map((s, i) => (i % 2 ? <mark key={i}>{s}</mark> : <span key={i}>{s}</span>))
}

export default function Periksa({ post, checked, dispatch }) {
  const [tab, setTab] = useState(null)

  function open(t) {
    setTab(t)
    dispatch({ type: 'BUKA_TAB', tab: t })
  }

  return (
    <div className="feed">
      <Post post={post} active />
      <section className="card">
        <div className="tabs">
          {TABS.map((t) => (
            <button key={t} className={tab === t ? 'tab on' : 'tab'} onClick={() => open(t)}>
              {checked.includes(t) && '✓ '}
              {t}
            </button>
          ))}
        </div>
        {tab ? (
          <div className="check">
            <strong>{TITLES[tab]}</strong>
            <div className={tab === 'Gambar' && post.image ? 'check-img' : ''}>
              {tab === 'Gambar' && post.image && <PostImage image={post.image} small />}
              <p>
                <Mark text={post.checks[tab]} />
              </p>
            </div>
          </div>
        ) : (
          <p className="muted">Choose a tab to review this post.</p>
        )}
      </section>
      <div className="buttons actions">
        <button className="primary" onClick={() => dispatch({ type: 'PUTUSKAN' })}>
          Decide
        </button>
        <span className="muted">Reviewed {checked.length} of {TABS.length}</span>
      </div>
    </div>
  )
}

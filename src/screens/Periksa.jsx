import { useState } from 'react'
import Post from '../components/Post.jsx'

const TABS = ['Source', 'Date', 'Account', 'Image']

export default function Periksa({ post, dispatch }) {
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
              {t}
            </button>
          ))}
        </div>
        <p>{tab ? post.checks[tab] : 'Select a tab to review this post.'}</p>
      </section>
      <div className="buttons">
        <button className="primary" onClick={() => dispatch({ type: 'PUTUSKAN' })}>
          Decide
        </button>
      </div>
    </div>
  )
}

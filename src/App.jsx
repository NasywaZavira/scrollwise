import { useEffect, useReducer } from 'react'
import { initialState, reducer } from './game/reducer.js'
import { FEATURED_ID } from './data/posts.js'
import Sidebar from './components/Sidebar.jsx'
import Beranda from './screens/Beranda.jsx'
import Linimasa from './screens/Linimasa.jsx'
import Periksa from './screens/Periksa.jsx'
import Keputusan from './screens/Keputusan.jsx'
import MeterModal from './screens/MeterModal.jsx'
import Laporan from './screens/Laporan.jsx'

const ADMIN = {
  linimasa: 'The campus feed is busy. Check each post before deciding.',
  periksa: 'Look into the post before making a decision.',
  keputusan: 'Removing a post is easy, but not always right. Think it through.',
}
const ADMIN_METER = {
  biarkan: 'Left as is. Let’s hope it doesn’t backfire. On to the next post.',
  konteks: 'Context added. On to the next post.',
  hapus: 'Removed. Make sure this is moderation, not censorship. On to the next post.',
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, undefined, () => initialState())
  const post = state.posts.find((p) => p.id === state.activeId)
  const { screen } = state
  const back = () => dispatch({ type: 'KEMBALI' })

  useEffect(() => {
    const onPop = () => dispatch({ type: 'KEMBALI' })
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  useEffect(() => {
    if (screen !== 'beranda' && !window.history.state?.sw) window.history.pushState({ sw: 1 }, '')
  }, [screen])

  if (screen === 'beranda') {
    return (
      <Shell>
        <Beranda sample={state.bank.find((p) => p.id === FEATURED_ID)} dispatch={dispatch} />
      </Shell>
    )
  }
  if (screen === 'laporan') {
    return (
      <Shell onBack={back}>
        <Laporan state={state} dispatch={dispatch} />
      </Shell>
    )
  }

  const admin = screen === 'meter' ? ADMIN_METER[state.lastResult.decision] : ADMIN[screen]
  return (
    <Shell tag="Campus Feed" onBack={back}>
      <div className="layout">
        <Sidebar meters={state.meters} adminMessage={admin} />
        {screen === 'linimasa' && <Linimasa state={state} dispatch={dispatch} />}
        {screen === 'periksa' && (
          <Periksa key={post.id} post={post} checked={state.checked} dispatch={dispatch} />
        )}
        {screen === 'keputusan' && <Keputusan post={post} state={state} dispatch={dispatch} />}
        {screen === 'meter' && <Linimasa state={state} dispatch={dispatch} />}
      </div>
      {screen === 'meter' && (
        <MeterModal result={state.lastResult} entry={state.history.at(-1)} dispatch={dispatch} />
      )}
    </Shell>
  )
}

function Shell({ tag, onBack, children }) {
  return (
    <div className="app">
      <header className="top">
        <span className="brand">Scroll Wise</span>
        {tag && <span className="muted">{tag}</span>}
        {onBack && <button className="back-button" onClick={onBack}>← Back</button>}
      </header>
      {children}
    </div>
  )
}

import { useReducer } from 'react'
import { initialState, reducer } from './game/reducer.js'
import Sidebar from './components/Sidebar.jsx'
import Beranda from './screens/Beranda.jsx'
import Linimasa from './screens/Linimasa.jsx'
import Periksa from './screens/Periksa.jsx'
import Keputusan from './screens/Keputusan.jsx'
import MeterModal from './screens/MeterModal.jsx'
import Laporan from './screens/Laporan.jsx'

// AdminBot messages by screen.
const ADMIN = {
  linimasa: 'The feed is busy. Check posts before making a decision.',
  periksa: 'Take a closer look before deciding.',
  keputusan: 'Deleting is quick, but it may not be right. Think it through.',
  meter: 'Your decision is recorded. Continue to the next post.',
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, undefined, () => initialState())
  const post = state.posts.find((p) => p.id === state.activeId)
  const { screen } = state

  if (screen === 'beranda') {
    return (
      <Shell>
        <Beranda sample={state.posts[0]} dispatch={dispatch} />
      </Shell>
    )
  }
  if (screen === 'laporan') {
    return (
      <Shell>
        <Laporan state={state} dispatch={dispatch} />
      </Shell>
    )
  }

  return (
    <Shell tag="Campus Feed">
      <div className="layout">
        <Sidebar meters={state.meters} adminMessage={ADMIN[screen]} />
        {screen === 'linimasa' && <Linimasa state={state} dispatch={dispatch} />}
        {screen === 'periksa' && <Periksa key={post.id} post={post} dispatch={dispatch} />}
        {screen === 'keputusan' && <Keputusan post={post} state={state} dispatch={dispatch} />}
        {screen === 'meter' && <Linimasa state={state} dispatch={dispatch} />}
      </div>
      {screen === 'meter' && <MeterModal result={state.lastResult} dispatch={dispatch} />}
    </Shell>
  )
}

function Shell({ tag, children }) {
  return (
    <div className="app">
      <header className="top">
        <span className="brand">Scroll Wise</span>
        {tag && <span className="muted">{tag}</span>}
      </header>
      {children}
    </div>
  )
}

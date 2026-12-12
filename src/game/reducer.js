import { FEATURED_ID, INITIAL_METERS, POSTS, SESSION_SIZE } from '../data/posts.js'

export const clamp = (n) => Math.max(0, Math.min(100, n))

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function pickPosts(bank, n = SESSION_SIZE) {
  const featured = bank.find((p) => p.id === FEATURED_ID)
  const safe = shuffle(bank.filter((p) => p.tricks.length === 0 && p !== featured))
  const required = [featured, safe[0]].filter(Boolean).slice(0, n)
  const selected = new Set(required)
  const rest = shuffle(bank.filter((p) => !selected.has(p))).slice(0, n - required.length)
  return shuffle([...required, ...rest])
}

export function initialState(bank = POSTS) {
  return {
    screen: 'beranda',
    bank,
    posts: pickPosts(bank),
    activeId: null,
    meters: { ...INITIAL_METERS },
    decision: null,
    marked: [],  
    checked: [],
    lastResult: null,
    history: [],
  }
}

export function reducer(state, action) {
  switch (action.type) {
    case 'MULAI':
      return { ...initialState(state.bank), screen: 'linimasa' }

    case 'KEMBALI':
      switch (state.screen) {
        case 'linimasa':
          return { ...state, screen: 'beranda' }
        case 'periksa':
        case 'laporan':
          return { ...state, screen: 'linimasa' }
        case 'keputusan':
          return { ...state, screen: state.from ?? 'linimasa' }
        case 'meter':
          return reducer(state, { type: 'LANJUT' })
        default:
          return state
      }

    case 'PERIKSA':
      return {
        ...state,
        screen: 'periksa',
        activeId: action.id,
        checked: [],
        decision: null,
        marked: [],
      }

    case 'BUKA_TAB':
      return state.checked.includes(action.tab)
        ? state
        : { ...state, checked: [...state.checked, action.tab] }

    case 'PUTUSKAN':
      return {
        ...state,
        screen: 'keputusan',
        from: state.screen,
        activeId: action.id ?? state.activeId,
        decision: null,
        marked: [],
        checked: action.id && action.id !== state.activeId ? [] : state.checked,
      }

    case 'PILIH_AKSI':
      return { ...state, decision: action.decision }

    case 'TOGGLE_TRICK':
      return {
        ...state,
        marked: state.marked.includes(action.trick)
          ? state.marked.filter((t) => t !== action.trick)
          : [...state.marked, action.trick],
      }

    case 'KIRIM': {
      if (!state.decision) return state
      const post = state.posts.find((p) => p.id === state.activeId)
      const delta = post.effects[state.decision]
      const before = state.meters
      const after = {
        kekacauan: clamp(before.kekacauan + delta.kekacauan),
        kepercayaan: clamp(before.kepercayaan + delta.kepercayaan),
        kewarasan: clamp(before.kewarasan + delta.kewarasan),
      }
      const entry = {
        postId: post.id,
        decision: state.decision,
        marked: state.marked,
        recognized: post.tricks.filter((t) => state.marked.includes(t)),
        missed: post.tricks.filter((t) => !state.marked.includes(t)),
        wrong: state.marked.filter((t) => !post.tricks.includes(t)),
        checkedTabs: state.checked,
      }
      return {
        ...state,
        screen: 'meter',
        meters: after,
        lastResult: { postId: post.id, decision: state.decision, before, after },
        history: [...state.history, entry],
      }
    }

    case 'LANJUT': {
      const done = state.posts.every((p) => state.history.some((h) => h.postId === p.id))
      return {
        ...state,
        screen: done ? 'laporan' : 'linimasa',
        activeId: null,
        decision: null,
        marked: [],
        checked: [],
      }
    }

    case 'LAPORAN':
      return state.history.length
        ? { ...state, screen: 'laporan', activeId: null, decision: null, marked: [], checked: [] }
        : state

    default:
      return state
  }
}


export function buildReport(state) {
  const count = (key) => {
    const out = {}
    for (const h of state.history) for (const t of h[key]) out[t] = (out[t] || 0) + 1
    return Object.entries(out)
  }
  return {
    recognized: count('recognized'),
    missed: count('missed'),
    wrong: count('wrong'),
    impacts: state.history.map((h) => {
      const post = state.posts.find((p) => p.id === h.postId)
      return { postId: h.postId, handle: post.handle, text: post.impact[h.decision] }
    }),
  }
}

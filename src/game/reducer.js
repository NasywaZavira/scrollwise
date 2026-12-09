// Inti alur permainan: satu reducer, mudah dites tanpa React.
// Layar: beranda -> linimasa -> (periksa) -> keputusan -> meter -> linimasa ... -> laporan

import { INITIAL_METERS, POSTS } from '../data/posts.js'

export const clamp = (n) => Math.max(0, Math.min(100, n))

export function initialState(posts = POSTS) {
  return {
    screen: 'beranda',
    posts,
    activeId: null, // unggahan yang sedang diperiksa/diputuskan
    meters: { ...INITIAL_METERS },
    decision: null, // 'biarkan' | 'konteks' | 'hapus'
    marked: [], // trik yang ditandai pemain pada unggahan aktif
    checked: [], // tab pemeriksaan yang sudah dibuka pada unggahan aktif
    lastResult: null, // hasil keputusan terakhir untuk modal meter
    history: [], // satu entri per unggahan yang sudah diputuskan
  }
}

export function reducer(state, action) {
  switch (action.type) {
    case 'MULAI':
      return { ...initialState(state.posts), screen: 'linimasa' }

    case 'PERIKSA': // tahap 2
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

    case 'PUTUSKAN': // tahap 3 (boleh langsung dari linimasa atau dari periksa)
      return {
        ...state,
        screen: 'keputusan',
        activeId: action.id ?? state.activeId,
        decision: null,
        marked: [],
        checked: action.id && action.id !== state.activeId ? [] : state.checked,
      }

    case 'PILIH_AKSI':
      return { ...state, decision: action.decision }

    case 'TANDAI_TRIK': // tahap 4
      return {
        ...state,
        marked: state.marked.includes(action.trik)
          ? state.marked.filter((t) => t !== action.trik)
          : [...state.marked, action.trik],
      }

    case 'KIRIM': {
      // tahap 5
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

    default:
      return state
  }
}

// Tahap 6: rekap untuk laporan akhir.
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

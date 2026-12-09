// GAME DATA. Edit this file to replace or add posts.
// All accounts and posts are fictional.

export const TRICKS = [
  'Impersonation',
  'Emotion',
  'Polarization',
  'Conspiracy',
  'Discredit',
  'Trolling',
]

export const TRICK_DESCRIPTIONS = {
  Impersonation: 'Pretending to be a trusted account or identity.',
  Emotion: 'Triggering strong emotions like anger or fear.',
  Polarization: 'Dividing public opinion into opposing sides.',
  Conspiracy: 'Spreading conspiracy narratives.',
  Discredit: 'Undermining the credibility of others or their sources.',
  Trolling: 'Provoking arguments or disruption online.',
}

export const ACTIONS = {
  biarkan: 'Leave it',
  konteks: 'Add context',
  hapus: 'Remove it',
}

export const INITIAL_METERS = { kekacauan: 72, kepercayaan: 55, kewarasan: 40 }

export const METER_LABELS = {
  kekacauan: 'Campus Chaos',
  kepercayaan: 'Trust',
  kewarasan: 'Well-being',
}

// effects[action] = meter changes. impact[action] = final report text.
export const POSTS = [
  {
    id: 'kantin',
    name: 'Official Campus Info',
    handle: '@official_campus_info',
    age: 'account created 3 days ago',
    text: 'The campus will close all cafeterias starting Monday. An inside source says so. Share before this gets deleted.',
    highlights: ['An inside source says so', 'Share before this gets deleted'],
    image: 'Illustration: a crowded line at the campus gate',
    replies: '214',
    reposts: '1.2K',
    tricks: ['Impersonation', 'Emotion'],
    checks: {
      Source: 'There is no link or official announcement, only an unnamed "inside source."',
      Date: 'No announcement date is given.',
      Account: 'The account was created 3 days ago and uses a name similar to the official account.',
      Image: 'The same image appears in a 2019 news archive showing flooding in another city. It is unrelated to the campus gate.',
    },
    effects: {
      biarkan: { kekacauan: 10, kepercayaan: -8, kewarasan: -4 },
      konteks: { kekacauan: -8, kepercayaan: 6, kewarasan: -3 },
      hapus: { kekacauan: -10, kepercayaan: 2, kewarasan: -2 },
    },
    impact: {
      biarkan: 'Leaving the cafeteria rumor up lets misinformation spread and reduces trust.',
      konteks: 'Adding context lets readers see the evidence and slows further sharing.',
      hapus: 'Removing the rumor stops it quickly, but readers may not learn why it was false.',
    },
  },
  {
    id: 'jurusan',
    name: 'Department Debater',
    handle: '@department_debater',
    age: '2 hours ago',
    text: 'Students in the department next door just want attention and never do any real work. Agree? Comment below.',
    highlights: ['Agree? Comment below.'],
    image: null,
    replies: '893',
    reposts: '340',
    tricks: ['Emotion', 'Polarization', 'Discredit', 'Trolling'],
    checks: {
      Source: 'There is no data or example, only a generalizing opinion.',
      Date: 'Posted 2 hours ago.',
      Account: 'The account is active, and most posts provoke arguments between departments.',
      Image: 'No image.',
    },
    effects: {
      biarkan: { kekacauan: 6, kepercayaan: -2, kewarasan: -6 },
      konteks: { kekacauan: -2, kepercayaan: 3, kewarasan: -2 },
      hapus: { kekacauan: -6, kepercayaan: -3, kewarasan: 1 },
    },
    impact: {
      biarkan: 'Leaving the divisive post up may fuel arguments and expand its reach.',
      konteks: 'Adding context reminds readers that the post is designed to provoke debate.',
      hapus: 'Removing the post may calm the debate, but some may see it as censorship.',
    },
  },
  {
    id: 'begadang',
    name: 'Late Night Club',
    handle: '@late_night_club',
    age: '5 hours ago',
    text: 'Like if you stay up late, repost if you sleep early. Comment for a chance to win a phone top-up.',
    highlights: ['Comment for a chance to win a phone top-up.'],
    image: null,
    replies: '1.8K',
    reposts: '2.4K',
    tricks: ['Trolling'],
    checks: {
      Source: 'There is no information, only a prompt to interact.',
      Date: 'Posted 5 hours ago.',
      Account: 'Many replies come from new accounts using similar wording.',
      Image: 'No image.',
    },
    effects: {
      biarkan: { kekacauan: 5, kepercayaan: -3, kewarasan: -2 },
      konteks: { kekacauan: -3, kepercayaan: 4, kewarasan: -1 },
      hapus: { kekacauan: -5, kepercayaan: 1, kewarasan: 0 },
    },
    impact: {
      biarkan: 'Leaving the engagement bait up lets artificial activity boost the account’s reach.',
      konteks: 'Adding context helps readers recognize the promised reward as bait.',
      hapus: 'Removing the engagement bait stops its artificial reach without harming others.',
    },
  },
  {
    id: 'satire',
    name: 'Campus Satire',
    handle: '@campus_satire',
    age: '1 day ago',
    text: 'Good news: the cafeteria will be replaced with a fish pond so students can practice patience while waiting in line.',
    highlights: [],
    image: null,
    replies: '96',
    reposts: '210',
    tricks: [],
    checks: {
      Source: 'It does not claim to be official, and the wording is clearly a joke.',
      Date: 'Posted 1 day ago.',
      Account: 'An established campus satire account that is open about its purpose.',
      Image: 'No image.',
    },
    effects: {
      biarkan: { kekacauan: 0, kepercayaan: 2, kewarasan: 3 },
      konteks: { kekacauan: 0, kepercayaan: 0, kewarasan: 0 },
      hapus: { kekacauan: -1, kepercayaan: -6, kewarasan: -3 },
    },
    impact: {
      biarkan: 'Leaving the satire up keeps criticism visible without harming anyone.',
      konteks: 'Adding context to the satire is unnecessary, but harmless.',
      hapus: 'Removing the satire may reduce confusion, but also silence criticism and seem like censorship.',
    },
  },
  {
    id: 'perpus',
    name: 'Campus Library',
    handle: '@campus_library',
    age: '3 hours ago',
    text: 'Reminder: the library is open until 9 p.m. during exam week. See the library website for the full schedule.',
    highlights: [],
    image: null,
    replies: '12',
    reposts: '48',
    tricks: [],
    checks: {
      Source: 'It links to the library website, which can be checked.',
      Date: 'Posted 3 hours ago, during exam week.',
      Account: 'An established official account with a verification badge.',
      Image: 'No image.',
    },
    effects: {
      biarkan: { kekacauan: 0, kepercayaan: 3, kewarasan: 2 },
      konteks: { kekacauan: 0, kepercayaan: 0, kewarasan: -1 },
      hapus: { kekacauan: 0, kepercayaan: -5, kewarasan: -2 },
    },
    impact: {
      biarkan: 'Leaving the library update alone is appropriate; ordinary posts do not need intervention.',
      konteks: 'Adding context to the library update is unnecessary.',
      hapus: 'Removing the library update deletes accurate information without a reason.',
    },
  },
]

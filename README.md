# Scroll Wise

Scroll Wise is a digital literacy game for university students. Review campus posts, check their sources and context, choose a moderation action, and identify the tricks used to mislead or provoke readers.

## Play online

Access the game at [https://nasywazavira.github.io/scrollwise/](https://nasywazavira.github.io/scrollwise/).

## Run locally

Install [Node.js](https://nodejs.org/) and npm, then run these commands from the project directory:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite in your browser. The other available scripts are:

```sh
npm run lint    # Check the code with oxlint
npm run build   # Create a production build in dist/
npm run preview # Preview the production build locally
```

## Project structure

```text
public/
  images/          Post images served by Vite
src/
  components/      Shared UI components, including post cards and meters
  data/posts.js    Trick definitions, meter values, and the post bank
  game/reducer.js  Game state, session selection, scoring, and report data
  screens/         Home, timeline, review, decision, and report screens
  App.jsx          Main application and screen routing
  main.jsx         React entry point
  index.css        Application styles
```

## Add a post

Add a uniquely identified object to the `POSTS` array in `src/data/posts.js`. Keep the post's content, review notes, tags, effects, and impact together:

```js
{
  id: 'unique-post-id',
  label: 'Short description of the post',
  name: 'Account display name',
  handle: '@account_handle',
  age: '1 hour ago',
  text: 'Post text goes here.',
  highlights: [],
  image: null,
  replies: '12',
  reposts: '34',
  tricks: ['Emotional bait'],
  checks: {
    Source: 'What is known about the post’s source.',
    Date: 'Whether the post date fits its claim.',
    Account: 'What is known about the account.',
    Image: 'Whether the image matches the claim, or "No image."',
  },
  effects: {
    biarkan: { kekacauan: 5, kepercayaan: -4, kewarasan: -2 },
    konteks: { kekacauan: -3, kepercayaan: 4, kewarasan: 0 },
    hapus: { kekacauan: -3, kepercayaan: 1, kewarasan: 0 },
  },
  impact: {
    biarkan: 'Describe the likely impact of leaving the post as is.',
    konteks: 'Describe the likely impact of adding context.',
    hapus: 'Describe the likely impact of removing the post.',
  },
},
```

- Use only trick names declared in `TRICKS`. Use `tricks: []` for posts that do not use any listed trick.
- Each meter effect is a change, not a final value. The keys are `kekacauan` (Campus Chaos), `kepercayaan` (Trust), and `kewarasan` (Well-being).
- Set `image` to `null` for text-only posts. For an image, use `photo('filename', 'Description for screen readers')` and place `filename.webp` in `public/images/`.
- The `checks` keys must remain `Source`, `Date`, `Account`, and `Image`; they are used by the post review screen.
- To make a post the featured home-page example and guarantee it appears in each game session, set `FEATURED_ID` to its `id` in `src/data/posts.js`.

After adding posts, run `npm run lint` and `npm run build` to check the changes.

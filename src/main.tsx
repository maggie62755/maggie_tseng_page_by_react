import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// A note for whoever opens DevTools.
console.log(
  '%cHi, fellow developer 👋',
  'font: 600 16px Outfit, sans-serif; color: #99452F;',
  '\nThanks for looking under the hood. This site is hand-built with React and Vite, no template.' +
  '\nSource: https://github.com/maggie62755/maggie_tseng_page_by_react' +
  '\nTip: press 1–5 to jump between sections.',
)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

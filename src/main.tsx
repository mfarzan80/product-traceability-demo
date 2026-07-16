import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionGlobalConfig } from 'framer-motion'
import './index.css'
import App from './App.tsx'

// حالت بدون انیمیشن برای تست و اسکرین‌شات خودکار: ?noanim
if (new URLSearchParams(window.location.search).has('noanim')) {
  MotionGlobalConfig.skipAnimations = true
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

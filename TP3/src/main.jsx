import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AudioPlayer from './AudioPlayer.jsx'
import PomodoroTimer from './PomodoroTimer.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PomodoroTimer />
    <AudioPlayer />
  </StrictMode>,
)

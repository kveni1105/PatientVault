import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { theme } from './theme'
import './index.css'
import App from './App.jsx'
import { ProfileProvider } from './context/ProfileContext'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ProfileProvider>   {/* ✅ ADD THIS */}
        <App />
      </ProfileProvider>
    </ThemeProvider>
  </StrictMode>,
)
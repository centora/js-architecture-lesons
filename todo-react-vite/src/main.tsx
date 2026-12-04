import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import TodoApp from './components/TodoApp/TodoApp.tsx'
import { ThemeProvider } from './themeContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider><TodoApp /></ThemeProvider>
  </StrictMode>,
)

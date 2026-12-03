import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Landing from './designs/Landing'
import { LangContext } from './i18n'

const lang = document.documentElement.lang === 'ar' ? 'ar' : 'en'
createRoot(document.getElementById('root')).render(<StrictMode><LangContext.Provider value={lang}><Landing /></LangContext.Provider></StrictMode>)

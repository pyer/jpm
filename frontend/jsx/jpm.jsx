// jpm.jsx
//
import React from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Main from './main.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <Main />
  </StrictMode>
)


// keyboard.js
import React from 'react'
import { StrictMode } from 'react'
import { useState }   from 'react'
import { createRoot } from 'react-dom/client'
import Filter     from './filter.jsx'
import Message    from './message.jsx'
import Properties from './properties.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <JPM />
  </StrictMode>,
)

function JPM() {
    return (
    <>
        <Filter />
        <Message />
        <Properties />
    </>
    )

}

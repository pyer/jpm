import React from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Lang       from './lang.jsx'
import Filter     from './filter.jsx'
import Message    from './message.jsx'
import Properties from './properties.jsx'


console.log("JPM");
var lang = document.cookie;
console.log("Cookie : %s", lang);

createRoot(document.getElementById('lang')).render(
  <StrictMode>
    <Lang lang={lang}/>
  </StrictMode>
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <JPM />
  </StrictMode>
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


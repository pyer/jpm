// main.jsx
import { useState } from "react";
import Title      from './title.jsx'
import Menu       from './menu.jsx'
import Search     from './search.jsx'
import Filter     from './filter.jsx'
import Message    from './message.jsx'
import Properties from './properties.jsx'


export default function Main() {
    const cookie = document.cookie;
    console.log("Cookie : " + cookie);
    const [lang, setLang] = useState(cookie === "lang=en_US" ? 'en' : 'fr');

    function setCookie(value) {
      let exp = new Date();
      // cookie expires in 1 year
      exp.setTime(exp.getTime() + 31536000000);
      document.cookie = value + ";expires="+ exp.toUTCString();
    }

    function selectFrench() {
      console.log("selectFrench");
      setLang('fr');
      setCookie("lang=fr_FR");
    }

    function selectEnglish() {
      console.log("selectEnglish");
      setLang('en');
      setCookie("lang=en_US");
    }

  return (
    <>
    <nav className="navbar navbar-expand-lg navbar-light">
      <Title />

      <div className="collapse navbar-collapse bs-primary-bg-subtle" id="navbarSupportedContent">
        <Menu lang={lang} />

        <button className="btn flag flag-fr" type="button" onClick={selectFrench}></button>
        <button className="btn flag flag-us" type="button" onClick={selectEnglish}></button>

        <Search lang={lang} />
      </div>
    </nav>

      <Filter lang={lang} />
      <Message />
      <Properties lang={lang} />
    </>
  )
}


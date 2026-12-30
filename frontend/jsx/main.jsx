// main.jsx
//import { useEffect, useState } from "react";
import { useState } from "react";
import Search     from './search.jsx'
import Filter     from './filter.jsx'
import Message    from './message.jsx'
import Properties from './properties.jsx'


export default function Main() {
    const lang = document.cookie;
    const englishLabels = [ 'List',   'Verify',   'Add',     'Search'   ];
    const frenchLabels  = [ 'Lister', 'Vérifier', 'Ajouter', 'Chercher' ];

    const [labels, setLabels] = useState(lang === "lang=en_US" ? englishLabels : frenchLabels);
    console.log("Cookie : " + lang);

    function setCookie(value) {
      let exp = new Date();
      // cookie expires in 1 year
      exp.setTime(exp.getTime() + 31536000000);
      document.cookie = value + ";expires="+ exp.toUTCString();
    }

    function selectFrench() {
      console.log("selectFrench");
      setLabels(frenchLabels);
      setCookie("lang=fr_FR");
    }

    function selectEnglish() {
      console.log("selectEnglish");
      setLabels(englishLabels);
      setCookie("lang=en_US");
    }


  return (
    <>
    <nav className="navbar navbar-expand-lg navbar-light">
      <div className="navbar-brand fs-1 col">Java properties manager
        <span className="fs-6">1.0</span>
      </div>

      <div className="collapse navbar-collapse bs-primary-bg-subtle" id="navbarSupportedContent">
        <ul className="nav nav-pills col gap-3">
          <li className="nav-item active">
            <button className="btn btn-primary" type="submit">{labels[0]}</button>
          </li>
          <li className="nav-item">
            <button className="btn btn-primary" type="submit">{labels[1]}</button>
          </li>
          <li className="nav-item">
            <button className="btn btn-primary" type="submit">{labels[2]}</button>
          </li>
        </ul>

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


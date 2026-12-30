// lang.jsx
import { useState } from "react";

export default function Lang() {
  const [lang, setLang] = useState(document.cookie);
  console.log("Lang " + lang);


  function setCookie(value) {
    let exp = new Date();
    // cookie expires in 1 year
    exp.setTime(exp.getTime() + 31536000000);
    document.cookie = value + ";expires="+ exp.toUTCString();
    setLang(value);
  }

/*
const englishLabels = [ 'List',   'Verify',   'Add',     'Search'   ]
const frenchLabels  = [ 'Lister', 'Vérifier', 'Ajouter', 'Chercher' ]
var labels = frenchLabels;
*/

  function selectFrench() {
    console.log("selectFrench");
//    labels = frenchLabels;
    setCookie("lang=fr_FR");
  }

  function selectEnglish() {
    console.log("selectEnglish");
//    labels = englishLabels;
    setCookie("lang=en_US");
  }

/*
export function selectLang() {
    lang = document.cookie;
    console.log("Cookie : %s", lang);
    if (lang === "lang=en_US") {
      labels = englishLabels;
    } else {
      // default lang is french
      labels = frenchLabels;
    }
}
*/

  return (
    <>
        <button className="btn flag flag-fr" type="button" onClick={selectFrench}></button>
        <button className="btn flag flag-us" type="button" onClick={selectEnglish}></button>
    </>
  )
}

// lang.jsx
//

export default function Lang() {

  // Select lang
  function setCookie(value) {
    let exp = new Date();
    // cookie expires in 1 year
    exp.setTime(exp.getTime() + 31536000000);
    document.cookie = "lang=" + value + ";expires="+ exp.toUTCString();
  }

  function show(elements) {
    for (var i = 0; i < elements.length; i++) {
      elements[i].style.display = "initial";
    }
  }

  function hide(elements) {
    for (var i = 0; i < elements.length; i++) {
      elements[i].style.display = "none";
    }
  }

  // Lang selector

  function selectFrench() {
    console.log("selectFrench");
    hide(document.getElementsByClassName("en"));
    show(document.getElementsByClassName("fr"));
    setCookie("fr_FR");
  }

  function selectEnglish() {
    console.log("selectEnglish");
    hide(document.getElementsByClassName("fr"));
    show(document.getElementsByClassName("en"));
    setCookie("en_US");
  }

/*
    var lang = document.cookie;
    console.log("Cookie : %s", lang);
    if (lang === "lang=en_US") {
      selectEnglish();
    } else {
      // default lang is french
      selectFrench();
    }
*/

  console.log("Lang");
  return(
    <>
      <button className="btn flag flag-fr" type="button" onClick={selectFrench}></button>
      <button className="btn flag flag-us" type="button" onClick={selectEnglish}></button>
    </>
  )
}

/*
export function initLang() {
    const lang = document.cookie;
    console.log("Cookie : %s", lang);
    if (lang === "lang=en_US") {
      selectEnglish();
    } else {
      // default lang is french
      selectFrench();
    }
}
*/

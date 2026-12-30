// search.jsx

export default function Search({lang}) {

  var label = (lang === "lang=en_US" ? "Search" : "Cherche");

  return (
        <div className="col">
          <form className="input-group p-3" id="search">
            <input id="search" className="form-control" type="search" placeholder="..."></input>
            <button className="btn btn-primary" type="submit">{label}</button>
          </form>
        </div>
  )
}


// menu.jsx
//
export default function Menu({lang}) {

  var list  = (lang === 'en' ? 'List'   : 'Lister' );
  var verif = (lang === 'en' ? 'Verify' : 'Vérifier' );
  var add   = (lang === 'en' ? 'Add'    : 'Ajouter' );

  return (
        <ul className="nav nav-pills col gap-3">
          <li className="nav-item active">
            <button className="btn btn-primary" type="submit">{list}</button>
          </li>
          <li className="nav-item">
            <button className="btn btn-primary" type="submit">{verif}</button>
          </li>
          <li className="nav-item">
            <button className="btn btn-primary" type="submit">{add}</button>
          </li>
        </ul>
  )
}


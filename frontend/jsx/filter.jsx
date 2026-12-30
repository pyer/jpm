// filter.jsx
//
export default function Filter({lang}) {

  const environments = [
    { id: 0, name: '*' },
    { id: 1, name: 'DEV' },
    { id: 2, name: 'UAT' },
    { id: 3, name: 'QUA' },
    { id: 4, name: 'PROD' } ];

  const envList = environments.map(env => <option key={env.id} value={env.id}>{env.name}</option>);

  const roles = [
    { id: 0, name: '*' },
    { id: 1, name: 'Application' },
    { id: 2, name: 'Database' },
    { id: 3, name: 'Monitoring' } ];

  const rolesList = roles.map(role => <option key={role.id} value={role.id}>{role.name}</option>);

  const servers = [
    { id: 0, name: '*' },
    { id: 1, name: 'DEV1' },
    { id: 2, name: 'DEV2' },
    { id: 3, name: 'DEV3' },
    { id: 4, name: 'UAT1' },
    { id: 5, name: 'UAT2' },
    { id: 6, name: 'QUA' },
    { id: 7, name: 'PROD' } ];

  const serversList = servers.map(srv => <option key={srv.id} value={srv.id}>{srv.name}</option>);

  var envLabel  = (lang === "lang=en_US" ? "Environment" : "Environnement");
  var roleLabel = (lang === "lang=en_US" ? "Role" : "Rôle");
  var srvLabel  = (lang === "lang=en_US" ? "Server" : "Serveur");

  return (
    <>
        <form className='form-bar row'>
                        <div className='form-group col'>
                            <label className='form-label' htmlFor='version'>Version</label>
                            <input className='form-control' type='text' name='version' id='version' />
                        </div>
                        <div className='form-group col'>
                            <label className='form-label' htmlFor='ENV'>{envLabel}</label>
                            <select className='form-select' defaultValue="*" id='ENV'>
                              {envList}
                            </select>
                        </div>
                        <div className='form-group col'>
                            <label className='form-label' htmlFor='ROLE'>{roleLabel}</label>
                            <select className='form-select' defaultValue="*" id='ROLE'>
                              {rolesList}
                            </select>
                        </div>
                        <div className='form-group col'>
                            <label className='form-label' htmlFor='SRV'>{srvLabel}</label>
                            <select className='form-select' defaultValue="*" id='SRV'>
                              {serversList}
                            </select>
                        </div>
        </form>
    </>
  )
}

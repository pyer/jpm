// filter.jsx
//
import { useState } from "react";
import { updateProperties } from './properties.jsx';

export default function Filter({lang}) {

  var all = (lang === "en" ? "All" : "Tous");

  const environments = [
    { id: 0, name: all },
    { id: 1, name: 'DEV' },
    { id: 2, name: 'UAT' },
    { id: 3, name: 'QUA' },
    { id: 4, name: 'PROD' } ];

  const envList = environments.map(env => <option key={env.id} value={env.name}>{env.name}</option>);

  const roles = [
    { id: 0, name: all },
    { id: 1, name: 'Application' },
    { id: 2, name: 'Database' },
    { id: 3, name: 'Monitoring' } ];

  const rolesList = roles.map(role => <option key={role.id} value={role.name}>{role.name}</option>);

  const servers = [
    { id: 0, name: all,    env: all },
    { id: 1, name: 'DEV1', env: 'DEV' },
    { id: 2, name: 'DEV2', env: 'DEV' },
    { id: 3, name: 'DEV3', env: 'DEV' },
    { id: 4, name: 'UAT1', env: 'UAT' },
    { id: 5, name: 'UAT2', env: 'UAT' },
    { id: 6, name: 'QUA',  env: 'QUA' },
    { id: 7, name: 'PROD', env: 'PROD' } ];


  const [serversList, setServersList] = useState(servers.map(srv => <option key={srv.id} value={srv.name}>{srv.name}</option>));

  var envLabel  = (lang === "en" ? "Environment" : "Environnement");
  var roleLabel = (lang === "en" ? "Role" : "Rôle");
  var srvLabel  = (lang === "en" ? "Server" : "Serveur");

  var version     = '';
  var environment = '';
  var role        = '';
  var server      = '';

  function selectedVersion() {
    version = document.getElementById('version').value;
    console.log("version=" + version);
    updateProperties(version, environment, role, server);
  }

  function selectedEnv() {
    environment = document.getElementById('ENV').value;
    console.log("ENV=" + environment);
    updateProperties(version, environment, role, server);
    if ( environment === all ) {
      setServersList(servers.map(srv => <option key={srv.id} value={srv.name}>{srv.name}</option>));
    } else {
      var filtered = servers.filter(srv => srv.env === environment || srv.env === all);
      setServersList(filtered.map((srv) => <option key={srv.id} value={srv.name}>{srv.name}</option>));
    }
  }

  function selectedRole() {
    role = document.getElementById('ROLE').value;
    console.log("ROLE=" + role);
    updateProperties(version, environment, role, server);
  }

  function selectedServer() {
    server = document.getElementById('SRV').value;
    console.log("SRV=" + server);
    updateProperties(version, environment, role, server);
  }


  return (
    <>
        <form className='form-bar row'>
                        <div className='form-group col'>
                            <label className='form-label' htmlFor='version'>Version</label>
                            <input className='form-control' type='text' name='version' id='version' onInput={selectedVersion} />
                        </div>
                        <div className='form-group col'>
                            <label className='form-label' htmlFor='ENV'>{envLabel}</label>
                            <select className='form-select' id='ENV' onChange={selectedEnv}>
                              {envList}
                            </select>
                        </div>
                        <div className='form-group col'>
                            <label className='form-label' htmlFor='ROLE'>{roleLabel}</label>
                            <select className='form-select' id='ROLE' onChange={selectedRole}>
                              {rolesList}
                            </select>
                        </div>
                        <div className='form-group col'>
                            <label className='form-label' htmlFor='SRV'>{srvLabel}</label>
                            <select className='form-select' id='SRV' onChange={selectedServer}>
                              {serversList}
                            </select>
                        </div>
        </form>
    </>
  )
}

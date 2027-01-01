// properties.js
//
//import { useEffect, useState } from "react";

/*
export function selectedEnv() {
  console.log("change env");
}
*/

export function updateProperties(version, env, role, server)
{
  console.log("updateProperties");
//  Properties(lang='en');
}

export default function Properties({lang}) {

const properties = [
{
  id: 1,
  name:   'logLevel',
  value:  'DEBUG',
  env:    'DEV',
  role:   '',
  server: '',
}, {
  id: 2,
  name:   'logLevel',
  value:  'INFO',
  env:    'Prod',
  role:   '',
  server: '',
}, {
  id: 3,
  name:   'logLevel',
  value:  'DEBUG',
  env:    '',
  role:   '',
  server: '',
}, {
  id: 4,
  name:   'logLevel',
  value:  'DEBUG',
  env:    'DEV',
  role:   '',
  server: '',
}, {
  id: 5,
  name:   'timeout',
  value:  '2000',
  env:    'DEV',
  role:   '',
  server: '',
}, {
  id: 6,
  name:   'timeout',
  value:  '100',
  env:    '',
  role:   '',
  server: 'PROD',
}, {
  id: 7,
  name:   'timeout',
  value:  '500',
  env:    '',
  role:   '',
  server: '',
}];

  function Head() {
      if (lang === 'en') {
        return(
        <tr>
          <th>#</th>
          <th>Name</th>
          <th>Value</th>
          <th>Env</th>
          <th>Role</th>
          <th>Server</th>
        </tr>)
      } else {
        return(
        <tr>
          <th>#</th>
          <th>Nom</th>
          <th>Valeur</th>
          <th>Env</th>
          <th>Rôle</th>
          <th>Serveur</th>
        </tr>
      )
      }
  };

  const propertiesList = properties.map(prop =>
      <tr key={prop.id}>
        <td>{prop.id}</td>
        <td>{prop.name}</td>
        <td>{prop.value}</td>
        <td>{prop.env}</td>
        <td>{prop.role}</td>
        <td>{prop.server}</td>
      </tr>);

  return (
    <>
    <table className='table opacity-75'>
      <thead><Head /></thead>
      <tbody>{propertiesList}</tbody>
    </table>
    </>
  )
}


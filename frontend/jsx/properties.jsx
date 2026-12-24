// properties.js
//
export default function Properties() {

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

  const propertiesList = properties.map(prop =>
      <tr key={prop.id}>
        <th scope="row">{prop.id}</th>
        <td>{prop.name}</td>
        <td>{prop.value}</td>
        <td>{prop.env}</td>
        <td>{prop.role}</td>
        <td>{prop.server}</td>
      </tr>);

  return (
    <>
    <table className='table opacity-75'>
      <thead>
        <tr>
          <th scope='col'>#</th>
          <th scope='col'>Name</th>
          <th scope='col'>Value</th>
          <th scope='col'>Env</th>
          <th scope='col'>Role</th>
          <th scope='col'>Server</th>
        </tr>
      </thead>
      <tbody>
        {propertiesList}
      </tbody>
    </table>
    </>
  )
}


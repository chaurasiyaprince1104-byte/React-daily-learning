import React from 'react'
import Cards from './components/Cards'
 import user from './components/user'
const App = () => {
  const arr = [
    {user:"prince",
    age:20},
    {user:"harsh",
    age:23},
    {user:"krishna",
    age:24},
    {user:"laskh",
    age:22}
  ];
  arr.map(function(elem){
    console.log(elem.user);
  })
  return (
    <div className='parent'>
     
    </div>
  )
}

export default App
import React from 'react'

const App = () => {
    // const user = localStorage.getItem('user');
    // console.log(user);
    // localStorage.setItem('age',20)
    // const age = localStorage.getItem('age')
    // console.log(age);
    
    localStorage.removeItem('age')
    const user = {
      name:"prince",
      age:20,
      city:"surat"
    }
    
    localStorage.setItem('user',JSON.stringify(user))
  const usera = JSON.parse(localStorage.getItem('user'))
  console.log(user);
  
   return (
    <div>
      hii
    </div>
  )
}

export default App

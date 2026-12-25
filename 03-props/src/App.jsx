import React from 'react'
// import card from '/component/Card.jax'
import Card from './component/card'

const App = () => {
  return (
    <div className='parent'>
   <Card user="prince" age={20} /> <Card user="pintu" age={34} />
   <Card user="harsh" age={33} />
   <Card user="ankit" age={23} />
    </div>
  )
}

export default App

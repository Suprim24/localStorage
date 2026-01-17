import React from 'react'

const App = () => {

const age=[1,2,3,4,5];
localStorage.setItem('age',JSON.stringify(age))


  return (
    <div className='bg-re'>App</div>
  )
}

export default App
import React, { useState } from 'react'

const App = () => {
  const [num, setNum] = useState(0)
  
  function increaseNum(){
    if(num < 25){
      setNum(num+1)
    }
  }
  function decreaseNum(){
    if(num > 0){
      setNum(num-1)
    }
  }
  function jumpNum(){
    setNum(num+5)
  }
  function resetNum(){
  
    setNum("0")
  }
  return (
    <div className="container">
      <div className="box">
        <h3>{num}</h3>
      </div>

      <div className="btns">
        <button onClick={increaseNum}>increase</button>
        <button onClick={decreaseNum}>decrease</button>
        <button onClick={jumpNum}>jump by 5</button>
        <button onClick={resetNum}>reset</button>
      </div>
    </div>
  )
}

export default App
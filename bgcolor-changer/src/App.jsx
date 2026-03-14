import React, { useState } from 'react'

const App = () => {
  const [bgColor, setBgColor] = useState("bg-white")
  return (
    <>
    <div className={`h-screen flex items-center justify-center ${bgColor}`}>
     <div className='flex gap-4'>
     <button onClick={ () => {
      setBgColor("bg-red-500")}}
      className='px-4 py-2 bg-red-500  text-white rounded'
     >Red</button>

      <button onClick={ () => {
      setBgColor("bg-blue-500")}}
      className='px-4 py-2 bg-blue-500  text-white rounded'
     >Blue</button>

      <button onClick={ () => {
      setBgColor("bg-yellow-500")}}
      className='px-4 py-2 bg-yellow-500  text-white rounded'
     >Yellow</button>


      <button onClick={ () => {
      setBgColor("bg-green-500")}}
      className='px-4 py-2 bg-green-500 text-white rounded'
     >Green</button>

     <button onClick={ () => {
      setBgColor("bg-pink-500")}}
      className='px-4 py-2 bg-pink-500  text-white rounded'
     >Pink</button>

     <button onClick={ () => {
      setBgColor("bg-purple-500")}}
      className='px-4 py-2 bg-purple-500  text-white rounded'
     >purple</button>


     </div>
    </div>

    
    
    
    </>
  )
}

export default App
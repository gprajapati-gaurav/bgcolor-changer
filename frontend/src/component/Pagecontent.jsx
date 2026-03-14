import React from 'react'
import Left from './Left'
import Right from './Right'

const Pagecontent = () => {
  return (
    <div className='py-10 flex  items-center gap-10 h-[90vh] px-18'>
      <Left/>
      <Right/>
    </div>
  ) 
}

export default Pagecontent
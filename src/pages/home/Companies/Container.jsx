import React from 'react'
import InfiniteScroll from './InfiniteScroll'

const Container = () => {
  return (
    <div className=' bg-zinc-800 p-3 text-white pb-10'>
        <h1 className='text-[30px] text-center  mb-5'>Companies associated with us</h1>
        <InfiniteScroll/>
    </div>
  )
}

export default Container

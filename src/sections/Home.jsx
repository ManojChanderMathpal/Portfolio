import React from 'react'
import Navbar from '../components/Navbar'
const Home = () => {
  return (
    < >
        <Navbar />
        <div className='min-h-screen flex flex-row items-center justify-center w-[80%] m-auto gap-5'>
            <div className='gap-2.5 flex flex-col items-center'>
                <p className='text-4xl text-gray-500 items-center'>I am Front End Developer</p>
                <h1 className="text-9xl text-amber-700 font-extrabold">Manoj</h1>
            <h1 className='text-9xl text-amber-700 font-extrabold'>Mathpal</h1>
            <p className= 'text-3xl text-gray-500 items-center'>From Noida</p>
            </div>
        </div>
    </>
  )
}

export default Home
import React from 'react'

const Navbar = () => {
  return (
    <div className='flex flex-row gap-6 justify-between items-center p-4'>
        <div>
            <img src="/react.svg" alt="Logo" />
        </div>
        <nav>
            <ul className='flex flex-row gap-8 '>    
               <li><a href='#' className="hover:text-amber-600  duration-300">Home</a></li> 
                <li> <a href='#' className='hover:text-amber-600 duration-300 '>About</a></li>
                 <li><a href='#'>Skills</a></li>
                 <li><a href='#'>Experience</a></li>
                <li><a href='#'>Contact</a></li> 
            </ul>
        </nav>
        <div><button className='bg-amber-600 pt-4 pb-4 pr-3 pl-3 rounded-2xl'>Contact me</button></div>
    </div>
  )
}

export default Navbar
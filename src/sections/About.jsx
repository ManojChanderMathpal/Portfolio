
import React from 'react'

const About = () => {
  return (
    <div className='flex flex-col justify-center items-center max-h-screen pt-40 pb-40'>
        <div className='flex flex-col justify-center items-center'>
            <p className='text-gray-500'>Know Me More</p>
            <h2 className='text-3xl text-amber-500 font-bold'>ABOUT ME</h2>
            <div className='w-[70%] flex flex-row jsutify-center items-center mt-30 gap-12'>
                <p className='w-[50%] text-3xl font-bold'>Hi, I'm <span className='text-purple-600 '>Manoj Chander Mathpal</span> — A Web Designer <span className='text-gray-700'>with Creative Expertise & Years of Experience.</span></p>
                <p className='w-[50%] text-2xl font-normal'>Feel free to reach out to me for any web development projects or collaborations. I am always eager to take on new challenges and contribute my skills to create impactful digital experiences.</p>
            </div>
        </div>
        
        <div className='flex flex-row gap-16 mt-20'>
           
            <div className='flex flex-row gap-3 justify-center items-center'>
                <p className='text-5xl text-amber-500 font-bold'>82+</p>
                <p className='text-2xl text-gray-500 font-bold'>Projects<br></br> Completed</p>
            </div>
            <div className='flex flex-row gap-3 justify-center items-center'>
                <p className='text-5xl text-amber-500 font-bold'>5+</p>
                <p className='text-2xl text-gray-500 font-bold'>Years of <br></br>Experience</p>
            </div>
             <div className='flex flex-row gap-3 justify-center items-center'>
                <p className='text-5xl text-amber-500 font-bold'>5+</p>
                <p className='text-2xl text-gray-500 font-bold'>Years of <br></br>Experience</p>
            </div>
             <div className='flex flex-row gap-3 justify-center items-center'>
                <p className='text-5xl text-amber-500 font-bold'>5+</p>
                <p className='text-2xl text-gray-500 font-bold'>Years of <br></br>Experience</p>
            </div>
        </div>
    </div>
  )
}

export default About
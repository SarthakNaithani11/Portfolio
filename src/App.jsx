import { useState } from 'react'
import './index.css'
import Projects from './components/Projects'
import Link from './components/Link'


function App() {
  return (
    <div className="w-screen h-screen flex items-center justify-center relative overflow-hidden bg-[#0E0E0E] p-10">
      <div className='w-full h-full bg-white rounded-xl p-8 flex flex-col'>
        <div className='w-full flex justify-between items-center mb-5'>
          <h1 className='text-[5cqmin] font-Rockstar'>Sarthak Naithani</h1>
          <div className='flex text-[3cqmin] gap-6 font-[satoshi]'>
            <Link link='https://www.linkedin.com/in/sarthak-naithani-28b8162b1/' text='LinkedIn' color='black'/>
            <Link link='https://github.com/SarthakNaithani11' text='Github' color='black'/>
            <Link link='https://mail.google.com/mail/?view=cm&fs=1&to=naithanisarthak11@gmail.com' text='Contact' color='black'/>
          </div>
        </div>
        <div className='w-full flex-1 flex gap-8 overflow-hidden'>
          <div className='h-full flex-4  flex flex-col gap-2'>
            <div className='flex-1 w-full flex flex-col lg:text-[3.3cqmin] text-[2.7cqmin] font-[satoshi]'>
              <div className='w-full flex-1'>
                <h1>Front End Developer</h1>
              </div>
              <div className='w-full flex-1 flex items-end justify-end text-end text-balance leading-snug'>
                <h1>Focused on crafting intuitive and engaging digital experiences.</h1>
              </div>
            </div>
            <div className='w-full font-silka text-[2cqmin] flex flex-wrap justify-between tracking-tight'>
              <p>Place:Uttarakhand,India</p>
              <p>Born:23 March 2005</p>
            </div>
            <div className='w-full h-0.5 bg-gray-400'></div>
            <div className='flex-2 w-full flex flex-col gap-2 mt-4'>
              <h1 className='text-[4cqmin] text-black font-[satoshi]'>About Me.</h1>
              <div className='w-full flex-1 bg-black flex gap-4 text-white font-silka p-3 xl:text-[2cqmin] lg:text-[1.6cqmin] md:text-[1.3cqmin] text-[1.2cqmin] flex-col lg:text-justify'>
                <p>Final-year B.Tech student focused on front-end development, with hands-on experience from personal projects and collaborative work.
                I enjoy building clean, responsive interfaces and bringing ideas to life through thoughtful design and interaction.</p>
                <p>Currently looking for opportunities to apply my skills in a professional environment and grow as a developer.</p>
              </div>
            </div>
          </div>
          <div className='h-full flex-6 flex flex-col gap-2 overflow-hidden'>
            <Projects className='h-full w-full '/>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App

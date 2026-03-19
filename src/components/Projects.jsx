import React from 'react'
import { useRef } from 'react'
import gsap from 'gsap'
import img5 from '../assets/5.png'
import img6 from '../assets/6.png'
import img1 from '../assets/1.png'
import img2 from '../assets/2.png'
import Link from './Link'

const Projects = () => {
    const ref1 = useRef()
    const ref2 = useRef()
    
    const handleEnter = (card) => {
        if (!card) return
        const img = card.querySelector('.bg')
        const overlay = card.querySelector('.info')
        gsap.killTweensOf([img, overlay])
        gsap.to(img, {
            filter: 'blur(20px)',
            scale: 1.05,
            duration: 0.4,
            ease: 'power2.out'
        })
        gsap.to(overlay, {
            opacity: 1,
            scale: 1,
            zIndex: 1,
            duration: 0.4,
            ease: 'power2.out'
        })
    }

    const handleLeave = (card) => {
        if (!card) return
        const img = card.querySelector('.bg')
        const overlay = card.querySelector('.info')
        gsap.killTweensOf([img, overlay])
        gsap.to(img, {
            filter: 'blur(0px)',
            scale: 1,
            duration: 0.4,
            ease: 'power2.out'
        })
        gsap.to(overlay, {
            opacity: 0,
            scale: 0.95,
            zIndex: -1,
            duration: 0.3,
            ease: 'power2.out'
        })
    }

    return (
        <div className='w-full h-full overflow-hidden flex flex-col gap-3'>
            <h1 className='text-5xl text-black font-[satoshi]'>Recent Projects</h1>
            <div className='w-full flex-1 flex overflow-hidden bg-black border-7 border-black rounded-lg gap-2'>
                <div className="h-full flex-1 relative overflow-hidden" ref={ref1} onMouseEnter={() => handleEnter(ref1.current)} onMouseLeave={() => handleLeave(ref1.current)}>
                    <img src={img5} className={`h-full w-full backgorund1 bg`}/>
                    <div className={`h-full w-full absolute p-10 top-0 left-0 info opacity-0 -z-1 text-white`}>
                        <img src={img1} className='w-full object cover border-4 border-white rounded-lg'/>
                        <h1 className='text-[4cqmin] font-[satoshi] mt-3 text-center text-nowrap'>Recomm-Ender</h1>
                        <p className='text-[1.8cqmin] font-silka  mt-2 leading-tight font-semibold'>
                            A movie recommendation site where users enter a movie they like to get similar suggestions.
                            It analyzes the input movie’s genre, style, or features to find related films.
                        </p>
                        <div className='w-full flex items-end justify-end mt-5'>
                            <Link link='https://recomm-ender.vercel.app/' text='Visit Site' className='text-4xl font-[satoshi] text-end' color='white'/>
                        </div>
                    </div>
                </div>
                <div className="h-full flex-1 relative overflow-hidden" ref={ref2} onMouseEnter={() => handleEnter(ref2.current)} onMouseLeave={() => handleLeave(ref2.current)}>
                    <img src={img6} className={`h-full w-full background2 bg`}/>
                    <div className={`h-full w-full absolute p-10 top-0 left-0 info opacity-0 -z-1 text-black `}>
                        <img src={img2} className='w-full object cover border-4 border-black rounded-lg'/>
                        <h1 className='text-[4cqmin]  font-[satoshi] mt-3 text-center text-nowrap'>Presenter</h1>
                        <p className='text-[1.8cqmin] font-silka  mt-2 leading-tight font-bold'>
                            An AI presentation maker that helps users quickly create slides from simple inputs like a topic or text.
                            It uses AI to generate content, structure slides, and suggest visuals automatically.
                        </p>
                        <div className='w-full flex items-end justify-end mt-5'>
                            <Link link='https://presenter-five.vercel.app/' text='Visit Site' className='text-4xl font-[satoshi] text-end' color='black'/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Projects

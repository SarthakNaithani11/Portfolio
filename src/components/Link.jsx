import React from 'react'
import gsap from 'gsap'

const Link = ({text,link,className,color}) => {

    const handleEnter = (e) => {
        const line = e.currentTarget.querySelector('.line')

        gsap.killTweensOf(line)
        gsap.set(line, { transformOrigin: 'left' })

        gsap.to(line, {
            scaleX: 1,
            duration: 0.4,
            ease: 'power3.out'
        })
    }

    const handleLeave = (e) => {
        const line = e.currentTarget.querySelector('.line')

        gsap.killTweensOf(line)
        gsap.set(line, { transformOrigin: 'right' })

        gsap.to(line, {
            scaleX: 0,
            duration: 0.5,
            ease: 'power3.inOut'
        })
    }

    return (
        <div onMouseEnter={handleEnter} onMouseLeave={handleLeave} className="inline-block cursor-pointer">
            <span className="relative">
                <a href={link} className={className} target="_blank" rel="noopener noreferrer">{text}</a>
                <span className={`line absolute left-0 bottom-0 h-0.5 w-full bg-${color} origin-left scale-x-0`}></span>
            </span>
        </div>
    )
}

export default Link

'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'

const images = [
  '/assets/images/background/bg-e.jpg',
  '/assets/images/background/bg-slideshow-2.jpg',
  '/assets/images/background/bg-slideshow-3.jpg',
]

const SlideshowBanner = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentIndex(prevIndex => (prevIndex + 1) % images.length)
    }, 3000)

    return () => clearInterval(intervalId)
  }, [])

  return (
    <div className='relative -z-10 w-full md:h-[430px] h-[480px]'>
      {images.map((src, index) => (
        <Image
          key={src}
          src={src}
          sizes='100vw'
          unoptimized
          alt={`Slideshow image ${index + 1}`}
          fill
          className={`
            object-cover 
            transition-opacity 
            duration-1500 
            ease-in-out
            ${index === currentIndex ? 'opacity-100' : 'opacity-0'}
          `}
        />
      ))}
    </div>
  )
}

export default SlideshowBanner

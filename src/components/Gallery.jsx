import { useState } from 'react'
import bg from '../assets/trinity-background.png'
import trinity_logo from '../assets/trinity_logo.png'
import DomeGallery from './DomeGallery'

const SHORTLISTED_IMPORTS = import.meta.glob(
  '../assets/Shortlisted pics/**/*.{jpg,JPG,png,PNG,jpeg,JPEG}',
  { eager: true, import: 'default' }
)

const SHORTLISTED_IMAGES = Object.values(SHORTLISTED_IMPORTS).map((src) => ({ src, alt: '' }))

const Gallery = () => {
    return (
        <div className='relative w-full min-h-screen flex flex-col items-center'>
            <div className='fixed inset-0 bg-cover bg-center' style={{ backgroundImage: `url(${bg})`}}></div>

            <div className='relative z-10 flex flex-col items-center pt-5 '>
                <img src={trinity_logo} alt='Trinity Logo' className='w-24 h-auto'></img>
            </div>
            
            <div className="relative z-10 mt-32 w-full">
                <div className='w-full h-[85vh] flex justify-center items-start'>
                    <DomeGallery
                      images={SHORTLISTED_IMAGES}
                      fit={1.8}
                      fitBasis="width"
                      padFactor={0.1}
                      minRadius={500}
                      maxRadius={1600}
                      overlayBlurColor="rgba(0,0,0,0.4)"
                      showVignette={false}
                      grayscale={false}
                      verticalSpan={6}
                      segments={25}
                    />
                </div>
            </div>
        </div>
    )
}

export default Gallery
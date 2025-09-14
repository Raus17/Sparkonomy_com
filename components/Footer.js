import React from 'react'
import Image from 'next/image'  

const Footer = () => {
  return (
    <div className='flex flex-col items-center justify-center pt-10'> 
        <Image src="/footer2.png" alt="footer" width={100} height={100} />
        <p className="text-gray-500 text-center">sparking the creator economy</p>
    </div>
  )
}

export default Footer
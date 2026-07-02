"use client"
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

const Navbar = () => {
  const pathname = usePathname();

 if(pathname.startsWith('/player/admin')){
  return (null)
 }
  return (
    <nav className=' bg-black border-b border-solid fixed border-gray-700 text-white flex justify-between p-5 h-18 top-0 left-0 right-0  items-center z-4'>
        <Link className='font-semibold text-lg select-none' href={"/"}>
            <span>LIVE</span> <span className='p-2 rounded text-black bg-amber-500'>MATCHES</span>
        </Link>
        <Link className='flex justify-center items-center gap-2' target='_blank' href={'https://github.com/prajwal003-web-developer'}>
          <Image alt='Developer' src={'/developer.jpeg'} height={40} width={40} className='rounded-full'/>
          <span className='font-semibold text-sm select-none text-gray-400'>
            Prajwal Neupane
          </span>
        </Link>
    </nav>
  )
}

export default Navbar
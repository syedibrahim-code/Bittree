"use client"
import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const Navbar = () => {
  const pathname = usePathname()
  const showNavbar = ["/","/generate"].includes(pathname)

  return (<>
   {showNavbar && <div className="flex h-20 w-[90%] mx-auto bg-white rounded-full fixed top-10 left-4 right-4">
        <div className="flex h-full justify-around rounded-full  w-1/2">
           <div className="flex h-full items-center"><Link href={'/'}><img alt="Linktree" width="118" height="28" decoding="async" data-nimg="1" className="" src="/linktree.svg" style={{color: "transparent"}}></img></Link></div>
        <div className="flex items-center">
            <ul className='flex gap-4 font-semibold text-slate-950'>
                <li className='rounded-lg hover:bg-[#eff0ec] py-2 px-3 cursor-pointer transition-all duration-200'>Products</li>
                <li className='rounded-lg hover:bg-[#eff0ec] py-2 px-3 cursor-pointer transition-all duration-200'>Templates</li>
                <li className='rounded-lg hover:bg-[#eff0ec] py-2 px-3 cursor-pointer transition-all duration-200'>Pricing</li>
                <li className='rounded-lg hover:bg-[#eff0ec] py-2 px-3 cursor-pointer transition-all duration-200'>Marketplace</li>
                <li className='rounded-lg hover:bg-[#eff0ec] py-2 px-3 cursor-pointer transition-all duration-200'>Learn</li>
                <li className='rounded-lg hover:bg-[#eff0ec] py-2 px-3 cursor-pointer transition-all duration-200'>Pricing</li>
            </ul>

        </div>
        </div>
        <div className="flex w-1/2 items-center justify-end gap-3">
        <button className='h-4/6 px-4 text-xl hover:bg-[#e7e8e7] cursor-pointer transition-all duration-200  font-semibold bg-[#eff0ec] rounded-lg'>Login</button>
        <button className='h-4/6 px-4 text-xl hover:bg-[#2d3036]  cursor-pointer transition-all duration-200 font-semibold bg-[#1e2330] text-white rounded-full mr-4'>Sign up free</button>

        </div>
    </div>
}</>
  )
}

export default Navbar
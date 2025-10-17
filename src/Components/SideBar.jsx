import React from 'react'
import { FaSearch, FaUser,FaHome } from 'react-icons/fa'
import { IoMdSettings } from 'react-icons/io'

const SideBar = () => {
  return (
    <aside className='sidebar fixed flex flex-col justify-between items-center w-20 bg-black top-0 left-0 h-screen'>
     <div className="text-white flex flex-col justify-center">
        <FaHome size={25} className="mt-5"/>
        <FaUser size={25} className="my-5"/>
        <FaSearch size={25} />

     </div>
     <div className="text-white flex flex-col justify-center">
        <IoMdSettings size={25} className="my-5"/>
        <FaUser size={25} className="mb-2"/>
     </div>
      
    </aside>
  )
}

export default SideBar

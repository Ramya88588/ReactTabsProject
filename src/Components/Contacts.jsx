import React from 'react'
import { CiLinkedin } from 'react-icons/ci'
import { FaGithub } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'

const Contacts = () => {
  return (
    <div>
        <h1 className='font-bold text-2xl '>Contact me</h1>
     <div className='bg-gray-200 rounded-lg p-4 flex gap-8 mt-5 h-40 items-center justify-center'>
      <div>
      <FaXTwitter size={30} />
      <p>Twitter</p>
      </div>
      <div>
      <CiLinkedin size={30}/>
      <p>Linkedin</p>
      </div>
      <div>
      <FaGithub size={30}/>
      <p>GitHub</p>
      </div>
     </div>
    </div>
  )
}

export default Contacts


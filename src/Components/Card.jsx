import React from 'react'

const Card = ({title,description,image,link}) => {
  return (
    <div className="m-4 max-w-sm mx-auto">
      <img src={image} alt="" className="rounded-lg w-full h-48 object-cover"/>
      <div className="p-6">
      <h2 className="ont-bold text-2xl mb-2">{title}</h2>
      <p className="tex-gray-700 mb-4">{description}</p>
      <a href={link} className=" p-2 bg-white inline-block  text-black font-semibold rounded-lg shadow hover:bg-gray-600 hover:text-white transition duration-200">Learn More</a>
      
     </div>
    </div>
  )
}

export default Card

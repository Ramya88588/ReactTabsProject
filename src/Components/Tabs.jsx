import React, { useState } from 'react'
import { FaHome, FaInfoCircle,FaPhone} from 'react-icons/fa';
import { GoProjectSymlink } from 'react-icons/go';
import Contacts from './Contacts';
import About from "./About";
import Card from "./Card"
const tabs=[
    {
        id:"home",
        icon:<FaHome/>,
        label:"Home",
        content:(
            <div className="flex flex-wrap">
                {Array.from({length:6}).map((_,index)=>(
                    <Card key={index} title="How LLMs Work"
                    description="Explore more about the topic"
                    image="https://placehold.co/400x300"/>
                      ))}
            </div>
        )
    },
    {
        id:"about",
        icon:<FaInfoCircle />,
        label:"About",
        content:<About />,

    },
    {
        id:"projects",
        icon:<GoProjectSymlink />,
        label:"Projects",
        content:(
            <div className="flex flex-wrap">
                {Array.from({length:6}).map((_,index)=>(
                    <Card key={index} title="Amazing Project"
                    description="Full Stack Dev"
                    image="https://placehold.co/400x300"/>
                      ))}
            </div>
        )

    },
    {
        id:"contact",
        icon:<FaPhone/>,
        label:"Contact",
        content:<Contacts />
    }
]
const Tabs = () => {
    const [activeTab,setActiveTab]=useState(tabs[0].id);
  return (
    <div className='mt-10'>
        <div className="flex flex-wrap border-b-2 border-gray-200 space-x-5">
            {tabs.map(tab=>(
                <button key={tab.id} className={`flex-1 text-center py-2 px-4 font-medium text-sm ${activeTab===tab.id? 'border-b-2':'text-gray-600'}`} onClick={()=>setActiveTab(tab.id)}>
                    <div className="flex items-center justify-center space-x-2">
                        {tab.icon}
                        <span>{tab.label}</span>
                    </div>
                </button>
            ))}
        </div>
        <div className="mt-4 p-4 rounded-lg">
            {tabs.find((tab)=>tab.id===activeTab)?.content}
        </div>
    </div>
    
  )
}

export default Tabs


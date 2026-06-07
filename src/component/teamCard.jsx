import React from 'react'

function TeamCard({name, role, about,image}) {
    return (
        <div className="border border-black rounded-3xl p-6 flex flex-col gap-4 shadow-[0px_4px_0px_0px_#000000]">
            
            {/* Top - photo, name, role, linkedin */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <img 
                        src={image} 
                        alt={name} 
                        className="w-14 h-14 rounded-full object-cover"
                    />
                    <div>
                        <h3 className="font-bold text-lg">{name}</h3>
                        <p className="text-sm text-gray-600">{role}</p>
                    </div>
                </div>
                {/* LinkedIn icon */}
                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">in</span>
                </div>
            </div>

            {/* Divider */}
            <hr className="border-black"/>

            {/* About */}
            <p className="text-sm text-gray-700">{about}</p>

        </div>
    )
}

export default TeamCard
import React from 'react'
import TeamCard from './teamCard'
import Button from './buttons'



function Team (){

const team = [
    { 
        name: "John Smith", 
        role: "CEO and Founder", 
        about:"10+ of expirence in digital marketing",
        image: "/john.png"
    },
    { 
        name: "Jane Doe", 
        role: "Director of Operations", 
        about:"7+ of expirence in project management",
        image: "/jane.png"

    },
    { 
        name: "Michael Brown", 
        role: "Senior SEO Specialist", 
        about:"5+ of expirence in seo",
        image: "/micheal.png"

    }
]
return (
    <div className="flex flex-col gap-8">
        {/* Header */}
        <div className="flex items-center gap-8">
            <span className="bg-[#B9FF66] text-black font-bold text-2xl px-2 rounded">Team</span>
            <p className="text-sm text-gray-600 max-w-xs">Meet the skilled and experienced team behind our successful digital marketing strategies</p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-3 gap-6">
            {team.map(member => (
                <TeamCard
                    key={member.name}
                    name={member.name}
                    role={member.role}
                    about={member.about}
                    image={member.image} 
                />
            ))}
        </div>

        {/* Button */}
        <div className="flex justify-end">
            <Button text="See all team" color="dark" />
        </div>
    </div>
)


}

export default Team
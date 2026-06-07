import { useState } from 'react'

const testimonials = [
    {
        text: "We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence.",
        name: "John Smith",
        role: "Marketing Director at XYZ Corp"
    },
    {
        text: "Positivus has transformed our digital presence completely. Their strategies are data-driven and results-oriented. We saw a 200% increase in organic traffic within just 3 months.",
        name: "Jane Doe",
        role: "CEO at ABC Company"
    },
    {
        text: "The team at Positivus is exceptional. They understood our business goals and delivered beyond our expectations. Highly professional and dedicated.",
        name: "Michael Brown",
        role: "Founder at StartupXYZ"
    },
    {
        text: "Working with Positivus was the best decision we made for our business. Their digital marketing expertise is unmatched.",
        name: "Emily Johnson",
        role: "CMO at TechCorp"
    },
]

function Testimonials() {
    const [currentIndex, setCurrentIndex] = useState(0)

    const prev = () => {
        setCurrentIndex(currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1)
    }

    const next = () => {
        setCurrentIndex(currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1)
    }

    const visible = [
        testimonials[(currentIndex) % testimonials.length],
        testimonials[(currentIndex + 1) % testimonials.length],
        testimonials[(currentIndex + 2) % testimonials.length],
    ]

    return (
        <div className="flex flex-col gap-8">
            {/* Header */}
            <div className="flex items-center gap-8">
                <span className="bg-[#B9FF66] text-black font-bold text-2xl px-2 rounded">Testimonials</span>
                <p className="text-sm text-gray-600 max-w-xs text-left">Hear from Our Satisfied Clients: Read Our Testimonials to Learn More about Our Digital Marketing Services</p>
            </div>

            {/* Slider */}
            <div className="bg-gray-900 rounded-3xl p-10 flex flex-col gap-8">

                {/* Cards */}
                <div className="grid grid-cols-3 gap-6 items-center">
                    {visible.map((item, index) => (
                        <div
                            key={index}
                            className={`border border-gray-600 rounded-3xl p-6 flex flex-col gap-6 relative transition-transform duration-300
                                ${index === 1 ? 'scale-105 border-white' : 'scale-95 opacity-80'}`}
                        >
                            {/* Text */}
                            <p className="text-white text-sm text-left">"{item.text}"</p>

                            {/* Speech bubble triangle */}
                            <div className="w-4 h-4 bg-gray-900 border-l border-b border-gray-600 absolute -bottom-2 left-8 rotate-[-45deg]"></div>

                            {/* Name and role */}
                            <div className="mt-4 text-left">
                                <p className="text-[#B9FF66] font-bold">{item.name}</p>
                                <p className="text-gray-400 text-sm">{item.role}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Controls */}
                <div className="flex items-center justify-center gap-6">
                    <button onClick={prev} className="text-white text-xl">←</button>

                    {/* Dots */}
                    <div className="flex gap-2">
                        {testimonials.map((_, index) => (
                            <div
                                key={index}
                                className={`w-3 h-3 rounded-full border border-white ${currentIndex === index ? 'bg-[#B9FF66]' : 'bg-transparent'}`}
                            />
                        ))}
                    </div>

                    <button onClick={next} className="text-white text-xl">→</button>
                </div>

            </div>
        </div>
    )
}

export default Testimonials
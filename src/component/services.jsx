import React from 'react'

const Services = () => {
    return (
        <div className="flex flex-col gap-8">
            {/* Header */}
            <div className="flex items-center gap-8">
                <span className="bg-[#B9FF66] text-black font-bold text-2xl px-2 rounded">Our Working Process</span>
                <p className="text-sm text-gray-600 max-w-xs">
                    Step by Step Guide to Achieving Your Business Goals
                </p>
            </div>

            {/* Cards */}
            <div className="flex flex-col gap-4">

                {/* Open Card - green */}
                <div className="bg-[#B9FF66] border border-black rounded-3xl p-8 flex flex-col gap-4 shadow-[0px_4px_0px_0px_#000000]">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-black">
                            <span className="font-bold text-2xl">01</span>
                            <span className="font-bold text-xl">Consultation</span>
                        </div>
                        <button className="w-8 h-8 rounded-full border border-black flex items-center justify-center text-xl">−</button>
                    </div>
                    <hr className="border-black"/>
                    <p className=" text-gray-800">
                        During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing <br /> efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.
                    </p>
                </div>

                {/* card 2 */}
                <div className="bg-white border border-black rounded-3xl p-8 flex flex-col gap-4 shadow-[0px_4px_0px_0px_#000000]">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-black">
                            <span className="font-bold text-2xl">02</span>
                            <span className="font-bold text-xl">Research and Strategy Development</span>
                        </div>
                        <button className="w-8 h-8 rounded-full border border-black flex items-center justify-center text-xl">+</button>
                    </div>
                </div>

                {/* card 3 */}
                <div className="bg-white border border-black rounded-3xl p-8 flex flex-col gap-4 shadow-[0px_4px_0px_0px_#000000]">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-black">
                            <span className="font-bold text-2xl">02</span>
                            <span className="font-bold text-xl">Implementation</span>
                        </div>
                        <button className="w-8 h-8 rounded-full border border-black flex items-center justify-center text-xl">+</button>
                    </div>
                </div>

                {/* card 4 */}
                <div className="bg-white border border-black rounded-3xl p-8 flex flex-col gap-4 shadow-[0px_4px_0px_0px_#000000]">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-black">
                            <span className="font-bold text-2xl">02</span>
                            <span className="font-bold text-xl">Monitoring and Optimization</span>
                        </div>
                        <button className="w-8 h-8 rounded-full border border-black flex items-center justify-center text-xl">+</button>
                    </div>
                </div>

                {/* card 5 */}
                <div className="bg-white border border-black rounded-3xl p-8 flex flex-col gap-4 shadow-[0px_4px_0px_0px_#000000]">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-black">
                            <span className="font-bold text-2xl">05</span>
                            <span className="font-bold text-xl">Reporting and Communication</span>
                        </div>
                        <button className="w-8 h-8 rounded-full border border-black flex items-center justify-center text-xl">+</button>
                    </div>
                </div>

                {/* card 6 */}
                <div className="bg-white border border-black rounded-3xl p-8 flex flex-col gap-4 shadow-[0px_4px_0px_0px_#000000]">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-black">
                            <span className="font-bold text-2xl">06</span>
                            <span className="font-bold text-xl">Continual Improvement</span>
                        </div>
                        <button className="w-8 h-8 rounded-full border border-black flex items-center justify-center text-xl">+</button>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Services
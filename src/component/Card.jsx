import React from 'react'

function Card() {
  return (
    <div className="grid grid-cols-2 grid-rows-3 gap-4">
        
        {/* FIRST CARD */}
        <div className="flex items-end justify-between p-8 border border-gray-300 rounded-3xl shadow-[0px_4px_0px_0px_#000000] min-h-55">
            <div className="flex flex-col justify-between h-full gap-10">
                <p className="bg-[#B9FF66] text-black text-xl font-semibold leading-tight w-fit px-2 rounded">
                Search engine <br/> optimization
                </p>
                <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-full bg-black border border-black flex items-center justify-center text-lg">
                        →
                    </div>
                    <span className="text-sm font-medium text-black">Learn more</span>
                </div>
            </div>
            <img src="/search_engine.png" alt="Search engine illustration" className="w-32 h-32 object-contain" />
        </div>
        {/* second div */}
        <div className="bg-[#B9FF66] flex items-end justify-between p-8 border border-gray-300 rounded-3xl shadow-[0px_4px_0px_0px_#000000] min-h-55">
            <div className="flex flex-col justify-between h-full gap-10">
                <p className="bg-white text-gray-600 text-xl font-semibold leading-tight w-fit px-2 rounded">
                Pay-per-click <br/> advertising
                </p>
                <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-full bg-black border border-black flex items-center justify-center text-lg">
                        →
                    </div>
                    <span className="text-sm font-medium text-black">Learn more</span>
                </div>
            </div>
            <img src="/Illustration.png" alt="Search engine illustration" className="w-32 h-32 object-contain" />
        </div>
        {/* third card */}
        <div className="bg-black flex items-end justify-between p-8 border border-gray-300 rounded-3xl shadow-[0px_4px_0px_0px_#000000] min-h-55">
            <div className="flex flex-col justify-between h-full gap-10">
                <p className="bg-white text-gray-600 text-xl font-semibold leading-tight w-fit px-2 rounded">
                Social media <br/> marketing
                </p>
                <div className="flex items-center gap-2">
                    <div className="bg-white w-9 h-9 rounded-full border border-black flex items-center justify-center text-lg">
                        →
                    </div>
                    <span className="text-sm font-medium text-gray-400">Learn more</span>
                </div>
            </div>
            <img src="/socia_media" alt="Search engine illustration" className="w-32 h-32 object-contain" />
        </div>
        {/* fouth */}

        <div className="flex items-end justify-between p-8 border border-gray-300 rounded-3xl shadow-[0px_4px_0px_0px_#000000] min-h-55">
            <div className="flex flex-col justify-between h-full gap-10">
                <p className="bg-[#B9FF66] text-black text-xl font-semibold leading-tight w-fit px-2 rounded">
                Email <br/> marketing
                </p>
                <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-full bg-black border border-black flex items-center justify-center text-lg">
                        →
                    </div>
                    <span className="text-sm font-medium text-black">Learn more</span>
                </div>
            </div>
            <img src="/email.png" alt="Search engine illustration" className="w-32 h-32 object-contain" />
        </div>

        {/* fitth */}
        <div className="bg-[#B9FF66] flex items-end justify-between p-8 border border-gray-300 rounded-3xl shadow-[0px_4px_0px_0px_#000000] min-h-55">
            <div className="flex flex-col justify-between h-full gap-10">
                <p className="bg-white text-gray-600 text-xl font-semibold leading-tight w-fit px-2 rounded">
                content <br/> creation
                </p>
                <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-full bg-black border border-black flex items-center justify-center text-lg">
                        →
                    </div>
                    <span className="text-sm font-medium text-black">Learn more</span>
                </div>
            </div>
            <img src="/content.png" alt="Search engine illustration" className="w-32 h-32 object-contain" />
        </div>
        {/* sixth card */}
        <div className="bg-black flex items-end justify-between p-8 border border-gray-300 rounded-3xl shadow-[0px_4px_0px_0px_#000000] min-h-55">
            <div className="flex flex-col justify-between h-full gap-10">
                <p className="bg-white text-gray-600 text-xl font-semibold leading-tight w-fit px-2 rounded">
                Analytics <br/> Trackling
                </p>
                <div className="flex items-center gap-2">
                    <div className="bg-white w-9 h-9 rounded-full border border-black flex items-center justify-center text-lg">
                        →
                    </div>
                    <span className="text-sm font-medium text-gray-400">Learn more</span>
                </div>
            </div>
            <img src="/analytics.png" alt="Search engine illustration" className="w-32 h-32 object-contain" />
        </div>
    </div> 
  )
}

export default Card

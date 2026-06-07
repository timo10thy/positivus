import React from 'react'

function CaseStudy() {
  return (
    <div className="flex flex-col gap-8 mt-20">
      {/* Header */}
      <div className="flex items-center gap-8">
        <span className="bg-[#B9FF66] text-black font-bold text-2xl px-2 rounded">Case Studies</span>
        <p className="text-sm text-gray-600 max-w-xs">Explore Real-Life Examples of Our Proven Digital Marketing Success through Our Case Studies</p>
      </div>

      {/* Cards */}
      <div className="bg-gray-900 rounded-3xl p-10 flex items-start justify-between divide-x divide-gray-600">
        
        <div className="flex flex-col gap-6 pr-10">
          <p className="text-white text-sm">For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.</p>
          <a href="#" className="text-[#B9FF66] flex items-center gap-2">Learn more →</a>
        </div>

        <div className="flex flex-col gap-6 px-10">
          <p className="text-white text-sm">For a B2B software company, we developed an SEO strategy that resulted in a first page ranking for key keywords and a 200% increase in organic traffic.</p>
          <a href="#" className="text-[#B9FF66] flex items-center gap-2">Learn more →</a>
        </div>

        <div className="flex flex-col gap-6 pl-10">
          <p className="text-white text-sm">For a national retail chain, we created a social media marketing campaign that increased followers by 25% and generated a 20% increase in online sales.</p>
          <a href="#" className="text-[#B9FF66] flex items-center gap-2">Learn more →</a>
        </div>

      </div>
    </div>
  )
}

export default CaseStudy
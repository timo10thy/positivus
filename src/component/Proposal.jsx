import React from 'react'
import Button from './buttons'

function Proposal() {
  return (
    <div className="mt-20 flex items-center justify-between p-2 bg-gray-100 rounded-3xl min-h-55 shadow-[0px_4px_0px_0px_#000000]">
      <div className="flex flex-col gap-4 max-w-sm">
        <h2 className="text-2xl font-bold text-gray-900">Let's make things happen</h2>
        <p className="text-sm text-gray-600">Contact us today to learn more about how our digital marketing services can help your business grow and succeed online.</p>
        <Button text="Get your free proposal" color="black" />
      </div>
      <img src="/illustration.png" alt="illustration" className="w-64 h-64 object-contain"/>
    </div>
  )
}

export default Proposal
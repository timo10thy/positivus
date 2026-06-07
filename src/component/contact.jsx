import { useState } from "react";

function Contact() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [message, setMessage] = useState("")
    const [option, setOption] = useState("sayhi")

    const handleSubmit = () => {
        console.log(name, email, message)
        setName('')
        setEmail('')
        setMessage('')
    }

    return (
        <div className="flex flex-col gap-8">
            {/* Header */}
            <div className="flex items-center gap-8">
                <span className="bg-[#B9FF66] text-black font-bold text-2xl px-2 rounded">Contact Us</span>
                <p className="text-sm text-gray-600 max-w-xs text-left">Connect with Us: Let's Discuss Your Digital Marketing Needs</p>
            </div>

            {/* Form Container */}
            <div className="bg-gray-100 rounded-3xl p-10 flex items-center justify-between">

                {/* Form */}
                <div className="flex flex-col gap-6 w-1/2">

                    {/* Radio Options */}
                    <div className="flex items-center gap-6">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="radio"
                                value="sayhi"
                                checked={option === "sayhi"}
                                onChange={() => setOption("sayhi")}
                                className="accent-[#B9FF66] w-4 h-4"
                            />
                            Say Hi
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="radio"
                                value="quote"
                                checked={option === "quote"}
                                onChange={() => setOption("quote")}
                                className="accent-[#B9FF66] w-4 h-4"
                            />
                            Get a Quote
                        </label>
                    </div>

                    {/* Name */}
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium">Name</label>
                        <input
                            placeholder="Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="border border-gray-300 rounded-lg px-4 py-3 text-sm bg-white outline-none focus:border-black"
                        />
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium">Email*</label>
                        <input
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="border border-gray-300 rounded-lg px-4 py-3 text-sm bg-white outline-none focus:border-black"
                        />
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium">Message*</label>
                        <textarea
                            placeholder="Message"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            rows={5}
                            className="border border-gray-300 rounded-lg px-4 py-3 text-sm bg-white outline-none focus:border-black resize-none"
                        />
                    </div>

                    {/* Button */}
                    <button
                        onClick={handleSubmit}
                        className="bg-gray-900 hover:bg-gray-700 text-white rounded-lg px-6 py-4 text-sm font-medium"
                    >
                        Send Message
                    </button>

                </div>

                {/* Image */}
                <img src="/form.png" alt="" className="w-80 object-contain" />

            </div>
        </div>
    )
}

export default Contact
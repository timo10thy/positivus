import { useState } from "react"
import NavLinks from "./navLinks"

function Footer() {
    const [email, setEmail] = useState("")

    const handleSubscribe = () => {
        console.log(email)
        setEmail('')
    }

    return (
        <div className="bg-gray-900 rounded-t-3xl px-10 py-12 flex flex-col gap-10">

            {/* Top row */}
            <div className="flex items-center justify-between">
                {/* Logo */}
                <div className="flex gap-2 items-center">
                    <img src="/Icon.png" alt="icon" className="w-8 h-8 invert" />
                    <span className="text-xl font-semibold text-white">Positivus</span>
                </div>

                {/* Nav Links */}
                <NavLinks color="light" />

                {/* Social Icons */}
                <div className="flex gap-4">
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                        <span className="text-black text-xs font-bold">in</span>
                    </div>
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                        <span className="text-black text-xs font-bold">f</span>
                    </div>
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                        <span className="text-black text-xs font-bold">tw</span>
                    </div>
                </div>
            </div>

            {/* Middle row */}
            <div className="flex items-start justify-between">
                {/* Left - Contact info */}
                <div className="flex flex-col gap-4">
                    <span className="bg-[#B9FF66] text-black text-sm font-medium px-3 py-1 rounded w-fit">Contact us:</span>
                    <p className="text-gray-400 text-sm">Email: info@positivus.com</p>
                    <p className="text-gray-400 text-sm">Phone: 555-567-8901</p>
                    <p className="text-gray-400 text-sm">Address: 1234 Main St<br/>Moonstone City, Stardust State 12345</p>
                </div>

                {/* Right - Subscribe */}
                <div className="bg-gray-800 rounded-2xl p-6 flex items-center gap-4">
                    <input
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-transparent border border-gray-600 rounded-lg px-4 py-3 text-white text-sm outline-none w-64"
                    />
                    <button
                        onClick={handleSubscribe}
                        className="bg-[#B9FF66] text-black font-medium px-6 py-3 rounded-lg text-sm whitespace-nowrap"
                    >
                        Subscribe to news
                    </button>
                </div>
            </div>

            {/* Divider */}
            <hr className="border-gray-700" />

            {/* Bottom row */}
            <div className="flex items-center gap-8">
                <p className="text-gray-400 text-sm">© 2023 Positivus. All Rights Reserved.</p>
                <a href="#" className="text-gray-400 text-sm underline">Privacy Policy</a>
            </div>

        </div>
    )
}

export default Footer
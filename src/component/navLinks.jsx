function NavLinks({ color }) {
    const textColor = color === "light" ? "text-white" : "text-black"

    return (
        <nav className={`flex gap-8 text-sm ${textColor}`}>
            <a href="#">About us</a>
            <a href="#">Services</a>
            <a href="#">Use Cases</a>
            <a href="#">Pricing</a>
            <a href="#">Blog</a>
        </nav>
    )
}

export default NavLinks
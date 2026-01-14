import logo from "../assets/logo.png"
import { useState } from "react"
export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 w-full z-50 bg-white/30 backdrop-blur shadow-md">
      <div className="max-w-7xl mx-auto px-6 h-17 flex items-center justify-between">
        
        {/* Brand */}
      <a href="#Home" className="flex items-center gap-3">
      <img
       src={logo}
       alt="Dhakal Krishi Farm logo"
       className="h-11 w-11 object-contain rounded-full"
      />
      <span className="text-2xl font-bold text-green-700">

       Dhakal Krishi Farm
      </span>
      </a>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <a href="#Home" className="hover:text-green-700 transition">
            Home
          </a>
          <a href="#About" className="hover:text-green-700 transition">
            About
          </a>
          <a href="#Products" className="hover:text-green-700 transition">
            Products
          </a>
          <a href="#Contact" className="hover:text-green-700 transition">
            Contact
          </a>
        </nav>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl"
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t">
          <nav className="flex flex-col px-6 py-4 gap-4 text-sm font-medium">
            <a onClick={() => setOpen(false)} href="#home">Home</a>
            <a onClick={() => setOpen(false)} href="#about">About</a>
            <a onClick={() => setOpen(false)} href="#products">Products</a>
            <a onClick={() => setOpen(false)} href="#contact">Contact</a>
          </nav>
        </div>
      )}
    </header>
  )
}
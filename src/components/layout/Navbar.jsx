import { useState } from "react";
 // replace with your logo
import logo from "../../assets/logo.png"


export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur shadow-sm">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <img src={logo} alt="Golden Oak" className="h-10 rounded" />
          <span className="font-bold text-xl">Golden Oak</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-10 font-medium text-neutral-700">
          <li><a href="#services" className="hover:text-brand-primary">Services</a></li>
          <li><a href="#projects" className="hover:text-brand-primary">Projects</a></li>
          <li><a href="#contact" className="hover:text-brand-primary">Contact</a></li>
        </ul>

        {/* CTA */}
        <a
          href="#contact"
          className="hidden md:inline-block px-8 py-3 rounded-xl font-semibold text-white bg-green-700 hover:bg-green-800 transition shadow-md"
        >
          Get a Quote
        </a>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white shadow-inner px-6 py-4">
          <a href="#services" className="block py-2">Services</a>
          <a href="#projects" className="block py-2">Projects</a>
          <a href="#contact" className="block py-2">Contact</a>
        </div>
      )}
    </header>
  );
}



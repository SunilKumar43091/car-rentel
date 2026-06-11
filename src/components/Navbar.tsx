import { useState } from "react";
import { Phone, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: "Home", path: "/" },
    { name: "Vehicles", path: "/vehicles" },
    { name: "Details", path: "/carDetails" },
    { name: "About Us", path: "/about" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <header className="bg-white py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6">
        {/* LOGO */}
        <div className="flex items-center gap-2 font-semibold text-gray-800">
          <Link to="/"><img src="/Logo.svg" alt="Car Rental Logo" /></Link>
        </div>

        {/* DESKTOP MENU */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`transition ${
                location.pathname === link.path
                  ? "text-black font-bold"
                  : "text-gray-700 hover:text-black"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* RIGHT CONTACT (DESKTOP) */}
        <div className="hidden md:flex items-center gap-3">
          <div className="bg-[#5937E0] text-white p-2 rounded-full">
            <Phone size={16} />
          </div>
          <div className="text-sm leading-tight">
            <p className="text-gray-500">Need help?</p>
            <p className="font-semibold text-gray-800">+996 247-1680</p>
          </div>
        </div>

        {/* MOBILE BUTTON */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-gray-800"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden mt-4 bg-white border-t pt-4 px-6 pb-6 space-y-4 text-sm font-medium text-gray-700">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setOpen(false)}
              className={`block ${
                location.pathname === link.path ? "font-bold text-black" : ""
              }`}
            >
              {link.name}
            </Link>
          ))}

          {/* CONTACT */}
          <div className="flex items-center gap-3 pt-4 border-t">
            <div className="bg-purple-600 text-white p-2 rounded-full">
              <Phone size={16} />
            </div>
            <div>
              <p className="text-gray-500 text-xs">Need help?</p>
              <p className="font-semibold text-gray-800">+996 247-1680</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
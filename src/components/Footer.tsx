
import { MapPin ,Mail ,Phone ,Facebook ,Instagram ,Twitter,Youtube     } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-700">
      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Top Info Row */}
        <div className="grid md:grid-cols-4 gap-6 border-b pb-6 mb-6">
          <div className="flex items-center gap-3">
            <Link to="/"><img src="/Logo.svg" alt="Car Rental Logo" /></Link>
          </div>

          <div className="flex items-start gap-3">
            <span><MapPin className="w-5 h-5"/></span>
            <div>
              <p className="font-semibold">Address</p>
              <p className="text-sm">Oxford Ave, Cary, NC 27511</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span><Mail className="w-5 h-5"/></span>
            <div>
              <p className="font-semibold">Email</p>
              <p className="text-sm">nwigery@yahoo.com</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span><Phone className="w-5 h-5"/></span>
            <div>
              <p className="font-semibold">Phone</p>
              <p className="text-sm">+537 547-6401</p>
            </div>
          </div>

        </div>

        {/* Main Footer */}
        <div className="grid md:grid-cols-4 gap-8">

          {/* About */}
          <div>
            <p className="text-sm leading-6">
              Faucibus faucibus pellentesque dictum turpis. Id pellentesque turpis massa a id iaculis lorem t...
            </p>

            <div className="flex gap-4 mt-4 text-lg">
              <span><Facebook className="w-5 h-5"/></span>
              <span><Instagram className="w-5 h-5"/></span>
              <span><Twitter className="w-5 h-5"/></span>
              <span><Youtube className="w-5 h-5"/></span>
            </div>
          </div>

          {/* Useful Links */}
          <div>
            <h3 className="font-semibold mb-3">Useful links</h3>
            <ul className="space-y-2 text-sm">
              <li>About us</li>
              <li>Contact us</li>
              <li>Gallery</li>
              <li>Blog</li>
              <li>F.A.Q</li>
            </ul>
          </div>

          {/* Vehicles */}
          <div>
            <h3 className="font-semibold mb-3">Vehicles</h3>
            <ul className="space-y-2 text-sm">
              <li>Sedan</li>
              <li>Cabriolet</li>
              <li>Pickup</li>
              <li>Minivan</li>
              <li>SUV</li>
            </ul>
          </div>

          {/* App Download */}
          <div>
            <h3 className="font-semibold mb-3">Download App</h3>

            <div className="space-y-3">
             <img
                src="/App Store.svg"
                className="h-10"
              />
              <img
                src="/Google Play.svg"
                className="h-10"
              />
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="text-center text-xs text-gray-500 mt-8">
          © Copyright Car Rental 2024. Design by Figma.guru
        </div>

      </div>
    </footer>
  );
}
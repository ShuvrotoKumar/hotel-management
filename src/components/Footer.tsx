import Link from "next/link";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative bg-[#15294b] text-white pt-12 pb-6 px-4">
      {/* Top Arrow */}
      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
        <svg width="40" height="24" viewBox="0 0 40 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="20,0 40,24 0,24" fill="#15294b" />
        </svg>
      </div>
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start gap-8">
        {/* Logo & Contact */}
        <div className="flex-1 min-w-[180px] mb-8 md:mb-0">
          <div className="mb-4">
            <div className="bg-yellow-400 inline-block px-3 py-1 rounded-sm font-bold text-[#15294b] text-lg tracking-widest">LUXURY</div>
            <span className="ml-2 text-white text-lg font-light tracking-wider">HOTELS</span>
          </div>
          <div className="text-sm text-white/80 leading-relaxed">
            497 Evergreen Rd. Roseville, CA 95673<br />
            +44 345 678 903<br />
            luxury.hotels@gmail.com
          </div>
        </div>
        {/* Links */}
        <div className="flex-1 min-w-[150px] mb-8 md:mb-0">
          <div className="mb-2 font-semibold">About Us</div>
          <ul className="space-y-1 text-sm text-white/80">
            <li><Link href="#">About Us</Link></li>
            <li><Link href="#">Contact</Link></li>
            <li><Link href="#">Terms & Conditions</Link></li>
          </ul>
        </div>
        {/* Socials */}
        <div className="flex-1 min-w-[150px] mb-8 md:mb-0">
          <div className="mb-2 font-semibold">Follow Us</div>
          <ul className="space-y-1 text-sm text-white/80">
            <li className="flex items-center gap-2"><FaFacebookF /> Facebook</li>
            <li className="flex items-center gap-2"><FaTwitter /> Twitter</li>
            <li className="flex items-center gap-2"><FaInstagram /> Instagram</li>
            <li className="flex items-center gap-2"><FaYoutube /> Youtube</li>
          </ul>
        </div>
        {/* Newsletter */}
        <div className="flex-1 min-w-[220px]">
          <div className="mb-2 font-semibold">Subscribe to our newsletter</div>
          <form className="flex">
            <input type="email" placeholder="Email Address" className="px-3 py-2 rounded-l bg-white text-[#15294b] focus:outline-none text-sm w-full" />
            <button type="submit" className="px-4 py-2 bg-yellow-400 text-[#15294b] font-semibold rounded-r hover:bg-yellow-300 transition">OK</button>
          </form>
        </div>
      </div>
    </footer>
  );
}

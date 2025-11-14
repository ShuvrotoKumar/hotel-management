import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full bg-[#11243e] flex justify-between items-center px-6 py-3">
      <div className="flex items-center">
        <div className="bg-yellow-400 px-4 py-2 rounded-sm font-bold text-[#11243e] text-lg tracking-widest">LUXURY</div>
       <span className="ml-2 text-white text-lg font-light tracking-wider">HOTELS</span>
      </div>
      <nav className="flex space-x-8 text-white font-medium text-sm">
        <Link href="/" className="hover:text-yellow-400 transition">Home</Link>
        <Link href="/facilities" className="hover:text-yellow-400 transition">Facilities</Link>
        <Link href="/rooms" className="hover:text-yellow-400 transition">Rooms</Link>
        <Link href="/contact" className="hover:text-yellow-400 transition">Contact us</Link>
      </nav>
    </header>
  );
}


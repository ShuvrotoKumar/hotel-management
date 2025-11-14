export default function HeroSection() {
  return (
    <section className="w-full bg-[#11243e] flex flex-col items-center justify-center text-center py-24 px-4">
      <h2 className="text-lg text-white font-light tracking-widest mb-2">WELCOME TO</h2>
      <h1 className="text-5xl md:text-6xl font-bold text-white mb-2">LUXURY <span className="font-light">HOTELS</span></h1>
      <p className="text-white text-lg md:text-xl mb-8">Book your stay and enjoy Luxury<br />redefined at the most affordable rates.</p>
      <button className="bg-yellow-400 text-[#11243e] font-semibold px-8 py-3 rounded shadow hover:bg-yellow-300 transition">BOOK NOW</button>
    </section>
  );
}


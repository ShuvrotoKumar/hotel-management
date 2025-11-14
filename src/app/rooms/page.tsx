import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const rooms = [
  {
    title: "SINGLE ROOM",
    img: "/room-1.svg",
    description:
      "Each of our bright, light-flooded rooms come with everything you could possibly need for a comfortable stay. And yes, comfort isn’t only qualities, we also value good design, detail, contemporary furnishing complemented by the rich tones of luxury palettes with subtle room scents from our room service and bathrobes and terracs.",
    detailsLabel: "VIEW ROOM DETAILS",
    price: "$147 / night",
  },
  {
    title: "TWIN ROOM",
    img: "/room-2.svg",
    description:
      "Each of our bright, light-flooded rooms come with everything you could possibly need for a comfortable stay. And yes, comfort isn’t only qualities, we also value good design, detail, contemporary furnishing complemented by the rich tones of luxury palettes with subtle room scents from our room service and bathrobes and terracs.",
    detailsLabel: "VIEW ROOM DETAILS",
    price: "$155 / night",
  },
];

export default function RoomsPage() {
  return (
    <div className="bg-white min-h-screen w-full font-sans">
      <Header />
      {/* Hero section with background image */}
      <section className="relative w-full h-[340px] flex flex-col justify-center items-center text-center" style={{ backgroundImage: 'url(/room-hero.svg)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="absolute inset-0 bg-[#11243e]/80 z-0" />
        <div className="relative z-10 flex flex-col items-center justify-center w-full h-full">
          <h2 className="text-lg text-white font-light tracking-widest mb-2">WELCOME TO</h2>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-2">LUXURY <span className="font-light">HOTELS</span></h1>
          <p className="text-white text-lg md:text-xl mb-6">Book your stay and enjoy Luxury<br />redefined at the most affordable rates.</p>
          <button className="bg-yellow-400 text-[#11243e] font-semibold px-8 py-3 rounded shadow hover:bg-yellow-300 transition">BOOK NOW</button>
        </div>
        <div className="absolute left-1/2 bottom-[-28px] transform -translate-x-1/2 z-20">
          <button className="bg-white rounded-full p-2 shadow-lg hover:bg-yellow-400 transition">
            <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="text-[#11243e] w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </section>

      {/* Rooms and Rates Section */}
      <section className="bg-white py-12 px-4 text-center">
        <h2 className="text-2xl font-bold text-[#11243e] mb-2 tracking-widest">ROOMS AND RATES</h2>
        <p className="text-[#11243e]/80 max-w-2xl mx-auto mb-10">Each of our bright, light-flooded rooms come with everything you could possibly need for a comfortable stay. And yes, comfort isn’t only qualities, we also value good design, detail, contemporary furnishing complemented by the rich tones of luxury palettes with subtle room scents from our room service and bathrobes and terracs.</p>
        <div className="flex flex-col gap-12 items-center">
          {rooms.map((room, idx) => (
            <div key={room.title} className="w-full max-w-2xl mx-auto border rounded-lg overflow-hidden bg-white shadow-lg">
              <div className="w-full h-64 relative">
                <Image src={room.img} alt={room.title} fill className="object-cover w-full h-64" />
              </div>
              <div className="bg-[#11243e] py-4">
                <span className="text-white text-lg font-bold tracking-widest">{room.title}</span>
              </div>
              <div className="p-6">
                <p className="text-[#11243e]/90 text-base mb-6">{room.description}</p>
                <div className="flex items-center justify-between">
                  <button className="flex items-center gap-2 text-[#11243e] font-semibold hover:underline">
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5">
                      <circle cx="12" cy="12" r="10" stroke="#11243e" strokeWidth="2" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h8" />
                    </svg>
                    {room.detailsLabel}
                  </button>
                  <button className="bg-yellow-400 text-[#11243e] font-semibold px-6 py-2 rounded shadow hover:bg-yellow-300 transition">
                    {room.price}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-12 px-4 text-center">
        <h4 className="text-xl font-semibold text-[#11243e] mb-4">Testimonials</h4>
        <p className="text-[#11243e]/80 italic max-w-xl mx-auto mb-2">“Calm, Serene, Retro – What a way to relax and enjoy”</p>
        <span className="block text-[#11243e] font-semibold">Mr. and Mrs. Baxter, UK</span>
      </section>

      <Footer />
    </div>
  );
}

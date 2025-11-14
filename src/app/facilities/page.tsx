import Image from "next/image";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";

const facilities = [
  {
    title: "THE GYM",
    img: "/facility-gym.svg",
    alt: "The Gym",
  },
  {
    title: "POOLSIDE BAR",
    img: "/facility-poolbar.svg",
    alt: "Poolside Bar",
  },
  {
    title: "SWIMMING POOL",
    img: "/facility-pool.svg",
    alt: "Swimming Pool",
  },
  {
    title: "RESTAURANT",
    img: "/facility-restaurant.svg",
    alt: "Restaurant",
  },
  {
    title: "LAUNDRY",
    img: "/facility-laundry.svg",
    alt: "Laundry",
  },
];

export default function FacilitiesPage() {
  return (
    <div className="bg-white min-h-screen w-full font-sans">
      {/* Header */}
      <Header />
      {/* Hero Section */}
      <HeroSection />

      {/* Facilities Section */}
      <section className="bg-white py-12 px-4 text-center">
        <h2 className="text-2xl font-bold text-[#11243e] mb-2 tracking-widest">FACILITIES</h2>
        <p className="text-[#11243e]/80 max-w-2xl mx-auto mb-10">You can power up or kick back in our luxury facilities. These are only a few select amenities at physical locations that make your stay special. Enjoy the gym, poolside bar, swimming pool, restaurant, and laundry services all on-site and included for all guests at no additional cost.</p>
        <div className="flex flex-col gap-12 items-center">
          {facilities.map((facility, idx) => (
            <div key={facility.title} className="w-full max-w-xl mx-auto">
              <div className="w-full rounded-lg overflow-hidden shadow-lg mb-2 backdrop-blur-md bg-white/30 border border-white/30 transition-transform duration-300 hover:scale-105 hover:bg-white/40">
                <Image src={facility.img} alt={facility.alt} width={700} height={400} className="object-cover w-full h-64" />
              </div>
              <div className="text-lg font-semibold text-[#11243e] tracking-wide mb-2">{facility.title}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-12 px-4 text-center">
        <h4 className="text-xl font-semibold text-[#11243e] mb-4">Testimonials</h4>
        <p className="text-[#11243e]/80 italic max-w-xl mx-auto mb-2">“Calm, Serene, Retro – What a way to relax and enjoy”</p>
        <span className="block text-[#11243e] font-semibold">Mr. and Mrs. Smith, UK</span>
        <div className="flex justify-center mt-4 gap-2">
          <span className="w-4 h-2 bg-yellow-400 rounded-sm inline-block" />
          <span className="w-4 h-2 bg-[#d3dbe6] rounded-sm inline-block" />
          <span className="w-4 h-2 bg-[#d3dbe6] rounded-sm inline-block" />
        </div>
      </section>

      <Footer />
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="bg-[#11243e] min-h-screen w-full font-sans">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <HeroSection />

      {/* Complimentary breakfast note */}
      <section className="bg-white text-[#11243e] text-center py-6 text-lg font-medium">
        All our room types are including complementary breakfast.
      </section>

      {/* Room Types and Features */}
      <section className="bg-white py-12 px-4 md:px-0" id="rooms">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Luxury Redefined */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-2xl font-bold text-[#11243e]">Luxury redefined</h3>
            <p className="text-[#11243e]/80 text-base">Our rooms are equipped to reinvigorate you. Lose yourself in the serene city of Miami, while we take care of your stay. Home away from home with the best of amenities and the ultimate paradise for yourself.</p>
            <button className="self-start bg-yellow-400 text-[#11243e] px-6 py-2 rounded shadow hover:bg-yellow-300 transition">EXPLORE</button>
          </div>
          <div className="w-full rounded-lg overflow-hidden shadow-lg backdrop-blur-md bg-white/30 border border-white/30 transition-transform duration-300 hover:scale-105 hover:bg-white/40">
            <Image src="/room-1.svg" alt="Luxury Room" width={600} height={350} className="object-cover w-full h-64" />
          </div>
        </div>
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center mt-16">
          <div className="w-full rounded-lg overflow-hidden shadow-lg md:order-2 backdrop-blur-md bg-white/30 border border-white/30 transition-transform duration-300 hover:scale-105 hover:bg-white/40">
            <Image src="/room-2.svg" alt="Beach View" width={600} height={350} className="object-cover w-full h-64" />
          </div>
          {/* Leave your worries */}
          <div className="flex flex-col space-y-4 md:order-1">
            <h3 className="text-2xl font-bold text-[#11243e]">Leave your worries in the sand</h3>
            <p className="text-[#11243e]/80 text-base">Relax by the white sand beach. Bring close the sea with the best view from your room. Our hotel is located at the heart of Miami, steps away from the beach and nightlife.</p>
            <button className="self-start bg-yellow-400 text-[#11243e] px-6 py-2 rounded shadow hover:bg-yellow-300 transition">EXPLORE</button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-12 px-4 text-center">
        <h4 className="text-xl font-semibold text-[#11243e] mb-4">Testimonials</h4>
        <p className="text-[#11243e]/80 italic max-w-xl mx-auto mb-2">“Calm, Serene, Retro – What a way to relax and enjoy”</p>
        <span className="block text-[#11243e] font-semibold">Mr. and Mrs. Smith, UK</span>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}


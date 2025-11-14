import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <div className="bg-white min-h-screen w-full font-sans">
      <Header />
      <section className="w-full bg-[#11243e] py-8 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-white tracking-widest">CONTACT-US</h1>
      </section>
      <section className="max-w-5xl mx-auto py-12 px-4 grid md:grid-cols-2 gap-8">
        {/* Left: Contact Info */}
        <div>
          <h2 className="text-xl font-bold text-[#11243e] mb-2">WE ARE HERE FOR YOU</h2>
          <p className="text-sm text-[#11243e]/90 mb-6">At Luxury Hotels, we take our customers seriously. Do you have any enquiries, complaints or requests, please forward it to our support desk and we will get back to you as soon as possible.</p>
          <div className="mb-4">
            <p className="font-medium text-[#11243e]">497 Evergreen Rd. Roseville,<br />CA 95673</p>
            <a href="#" className="font-bold text-[#11243e] flex items-center gap-2 mt-2 hover:underline">View map <span>&rarr;</span></a>
          </div>
          <div className="mb-2">
            <p className="text-[#11243e] font-medium">Phone: +44 345 678 903</p>
            <p className="text-[#11243e] font-medium">Email: luxury_hotels@gmail.com</p>
          </div>
        </div>
        {/* Right: Contact Form */}
        <form className="flex flex-col gap-4">
          <input type="text" placeholder="Name" className="border border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-[#11243e]" />
          <input type="email" placeholder="Email Address" className="border border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-[#11243e]" />
          <textarea placeholder="Message" rows={5} className="border border-gray-300 px-3 py-2 rounded focus:outline-none focus:border-[#11243e]" />
          <button type="submit" className="bg-yellow-400 text-[#11243e] font-semibold px-6 py-2 rounded shadow hover:bg-yellow-300 transition self-end">Submit</button>
        </form>
      </section>
      <Footer />
    </div>
  );
}

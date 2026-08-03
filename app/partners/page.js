import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ScrollAnimation from "../../components/ScrollAnimation";

const partners = [
  { name: "ABB", category: "Electrical & Automation" },
  { name: "Siemens", category: "Electrical & Automation" },
  { name: "Eaton", category: "Power Management" },
  { name: "Schneider Electric", category: "Electrical Distribution" },
  { name: "General Electric", category: "Power & Energy" },
  { name: "Mitsubishi Electric", category: "Automation" },
  { name: "Hitachi", category: "Industrial Systems" },
  { name: "Westinghouse", category: "Power Equipment" },
  { name: "Cooper Crouse-Hinds", category: "Explosion Proof" },
  { name: "Honeywell", category: "Instrumentation" },
  { name: "Emerson", category: "Process Control" },
  { name: "Yokogawa", category: "Instrumentation" },
  { name: "Phoenix Contact", category: "Connectors" },
  { name: "Weidmüller", category: "Connectivity" },
  { name: "Belden", category: "Cables" },
  { name: "3M", category: "Industrial Products" },
  { name: "Raychem (TE)", category: "Cable Accessories" },
  { name: "Swagelok", category: "Fluid Systems" },
  { name: "Fluke", category: "Testing Equipment" },
  { name: "Allen Bradley", category: "PLC & Automation" },
];

export default function Partners() {
  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-gray-900 via-red-900 to-gray-900 text-white py-20 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-1/2 w-96 h-96 bg-red-500 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <ScrollAnimation>
              <div className="inline-block bg-red-700 px-4 py-1.5 rounded mb-5">
                <span className="text-white text-sm font-semibold tracking-widest uppercase">Our Network</span>
              </div>
            </ScrollAnimation>
            <ScrollAnimation delay={100}>
              <h1 className="text-4xl md:text-6xl font-extrabold mb-4">Our Partners</h1>
            </ScrollAnimation>
            <ScrollAnimation delay={200}>
              <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                We are proud to partner with 20+ globally recognized industrial brands, bringing world-class quality to Pakistan.
              </p>
            </ScrollAnimation>
          </div>
        </section>

        {/* Partners Grid */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollAnimation>
              <div className="text-center mb-4">
                <div className="inline-block bg-red-700 px-4 py-1.5 rounded mb-5">
                  <span className="text-white text-sm font-semibold tracking-widest uppercase">Trusted Brands</span>
                </div>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">Building Trust Through Quality & Innovation</h2>
              <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12 text-lg">
                As an authorized distributor and partner of these global brands, we ensure that every product we supply meets the highest international standards.
              </p>
            </ScrollAnimation>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {partners.map((partner, index) => (
                <ScrollAnimation key={index} delay={100 + index * 30} type="scale">
                  <div className="bg-gray-50 p-6 rounded-2xl shadow-md hover-lift flex flex-col items-center justify-center text-center border border-gray-100 h-full min-h-[120px] group">
                    <p className="text-gray-800 font-bold text-lg group-hover:text-red-700 transition-colors">{partner.name}</p>
                    <p className="text-gray-500 text-xs mt-2 font-medium">{partner.category}</p>
                  </div>
                </ScrollAnimation>
              ))}
            </div>
          </div>
        </section>

        {/* Become a Partner CTA */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <ScrollAnimation>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Interested in Partnering With Us?</h2>
              <p className="text-gray-600 text-lg mb-8">
                We&apos;re always looking to expand our product portfolio. If you represent a brand and want to reach the Pakistani industrial market, let&apos;s talk.
              </p>
              <a
                href="/contact-us"
                className="inline-block bg-red-700 hover:bg-red-800 text-white px-10 py-4 rounded-xl font-semibold text-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5"
              >
                Contact Us
              </a>
            </ScrollAnimation>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
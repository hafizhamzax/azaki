import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ScrollAnimation from "../../components/ScrollAnimation";

export default function SupplyDivision() {
  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-gray-900 via-red-900 to-gray-900 text-white py-20 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-red-500 rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <ScrollAnimation>
              <div className="inline-block bg-red-700 px-4 py-1.5 rounded mb-5">
                <span className="text-white text-sm font-semibold tracking-widest uppercase">What We Supply</span>
              </div>
            </ScrollAnimation>
            <ScrollAnimation delay={100}>
              <h1 className="text-4xl md:text-6xl font-extrabold">Supply Division</h1>
            </ScrollAnimation>
          </div>
        </section>

        {/* Content */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollAnimation>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-10 text-center">Comprehensive Industrial Supply Solutions</h2>
            </ScrollAnimation>
            <ScrollAnimation delay={200}>
              <div className="max-w-4xl mx-auto text-gray-700 leading-relaxed space-y-6 text-lg">
                <p>Our Supply Division provides a wide range of high-quality products, including Electrical, Instrumental, Mechanical, Cables, Fabrication, and Structural Steel. Every product is sourced and supplied to meet the highest international standards, ensuring reliability and performance across diverse industries.</p>
                <p>Our product portfolio includes major brands like ABB, Siemens, Eaton, Schneider Electric, Mitsubishi, Hitachi, Westinghouse, and Cooper Crouse-Hinds.</p>
              </div>
            </ScrollAnimation>

            {/* Sub-pages Links */}
            <div className="mt-16">
              <ScrollAnimation delay={300}>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-10 text-center">Our Product Categories</h3>
              </ScrollAnimation>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  { href: "/supply-division/electrical", title: "Electrical", desc: "Complete range of electrical products for industrial applications", icon: "⚡" },
                  { href: "/supply-division/instrumentation", title: "Instrumentation", desc: "Precision measurement and control instruments", icon: "📊" },
                  { href: "/supply-division/mechanical", title: "Mechanical", desc: "High-quality mechanical equipment and components", icon: "⚙️" },
                  { href: "/supply-division/cables", title: "Cables", desc: "Industrial-grade cables for all applications", icon: "🔌" },
                  { href: "/supply-division/fabrication", title: "Fabrication", desc: "Custom metal fabrication services", icon: "🔧" },
                  { href: "/supply-division/structural-steel", title: "Structural Steel", desc: "Structural steel products and fabrication", icon: "🏗️" },
                ].map((item, index) => (
                  <ScrollAnimation key={index} delay={400 + index * 100} type="scale">
                    <Link href={item.href} className="block bg-white p-8 rounded-2xl shadow-lg hover-lift border-t-4 border-red-700 h-full">
                      <span className="text-3xl mb-3 block">{item.icon}</span>
                      <h4 className="text-xl md:text-2xl font-bold text-red-700 mb-3">{item.title}</h4>
                      <p className="text-gray-600 text-lg">{item.desc}</p>
                    </Link>
                  </ScrollAnimation>
                ))}
              </div>
            </div>

            {/* CTA */}
            <ScrollAnimation delay={700}>
              <div className="mt-16 bg-gradient-to-r from-red-50 to-orange-50 p-10 rounded-2xl border border-red-100 text-center">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Ready to Get Started?</h3>
                <p className="text-gray-700 mb-8 max-w-2xl mx-auto text-lg">Contact us today for a customized quote and let us help you with your industrial supply needs.</p>
                <Link href="/contact-us" className="inline-block bg-red-700 text-white px-10 py-4 rounded-xl hover:bg-red-800 transition-all duration-300 hover:shadow-lg text-lg font-semibold">
                  Request a Quote
                </Link>
              </div>
            </ScrollAnimation>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
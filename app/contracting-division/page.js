import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ScrollAnimation from "../../components/ScrollAnimation";

export default function ContractingDivision() {
  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-gray-900 via-red-900 to-gray-900 text-white py-20 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-500 rounded-full -translate-x-1/2 translate-y-1/2 blur-3xl"></div>
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <ScrollAnimation>
              <div className="inline-block bg-red-700 px-4 py-1.5 rounded mb-5">
                <span className="text-white text-sm font-semibold tracking-widest uppercase">Our Expertise</span>
              </div>
            </ScrollAnimation>
            <ScrollAnimation delay={100}>
              <h1 className="text-4xl md:text-6xl font-extrabold">Contracting Division</h1>
            </ScrollAnimation>
          </div>
        </section>

        {/* Content */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollAnimation>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-10 text-center">Expert Contracting & Field Services</h2>
            </ScrollAnimation>
            <ScrollAnimation delay={200}>
              <div className="max-w-4xl mx-auto text-gray-700 leading-relaxed space-y-6 text-lg">
                <p>Our Contracting Division offers expert Field Services, backed by technical excellence and industry experience. From retrofit, installation and commissioning of current projects and ongoing maintenance projects across Pakistan.</p>
              </div>
            </ScrollAnimation>

            {/* Sub-pages Links */}
            <div className="mt-16">
              <ScrollAnimation delay={300}>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-10 text-center">Our Services</h3>
              </ScrollAnimation>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                {[
                  { href: "/contracting-division/distributed-control-system", title: "Distributed Control System", desc: "Design, installation, and maintenance of DCS systems", icon: "🖥️" },
                  { href: "/contracting-division/leak-detection-system-technologies", title: "Leak Detection System Technologies", desc: "Advanced leak detection solutions for pipelines and facilities", icon: "🔍" },
                  { href: "/contracting-division/field-services-plant-services", title: "Field Services (Plant Services)", desc: "On-site support, commissioning, and maintenance services", icon: "🏭" },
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
            <ScrollAnimation delay={500}>
              <div className="mt-16 bg-gradient-to-r from-red-50 to-orange-50 p-10 rounded-2xl border border-red-100 text-center">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Ready to Get Started?</h3>
                <p className="text-gray-700 mb-8 max-w-2xl mx-auto text-lg">Contact us today for a customized quote and let us help you with your contracting needs.</p>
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
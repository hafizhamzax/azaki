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
        <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <ScrollAnimation>
              <h1 className="text-4xl md:text-6xl font-bold">Contracting Division</h1>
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
                <p>Our Contracting Division offers expert Field Services, backed by technical excellence and industry experience. From retrofit, installation and commissioning of current projects and ongoing maintenance projects.</p>
              </div>
            </ScrollAnimation>

            {/* Sub-pages Links */}
            <div className="mt-16">
              <ScrollAnimation delay={300}>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-10 text-center">Our Services</h3>
              </ScrollAnimation>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
                {[
                  { href: "/contracting-division/distributed-control-system", title: "Distributed Control System", desc: "Design, installation, and maintenance of DCS systems" },
                  { href: "/contracting-division/leak-detection", title: "Leak Detection System Technologies", desc: "Advanced leak detection solutions" },
                  { href: "/contracting-division/field-services", title: "Field Services (Plant Services)", desc: "On-site support and maintenance services" },
                ].map((item, index) => (
                  <ScrollAnimation key={index} delay={400 + index * 100} type="scale">
                    <Link href={item.href} className="block bg-white p-8 rounded-2xl shadow-lg hover-lift border-t-4 border-blue-700">
                      <h4 className="text-xl md:text-2xl font-bold text-blue-700 mb-3">{item.title}</h4>
                      <p className="text-gray-600 text-lg">{item.desc}</p>
                    </Link>
                  </ScrollAnimation>
                ))}
              </div>
            </div>

            {/* Online Purchase */}
            <ScrollAnimation delay={500}>
              <div className="mt-16 bg-gradient-to-r from-blue-50 to-indigo-50 p-10 rounded-2xl border border-blue-100 text-center">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Ready to Get Started?</h3>
                <p className="text-gray-700 mb-8 max-w-2xl mx-auto text-lg">Contact us today for a customized quote and let us help you with your contracting needs.</p>
                <Link href="/contracting-division/online-purchase" className="inline-block bg-blue-700 text-white px-10 py-4 rounded-xl hover:bg-blue-800 transition-all duration-300 hover:shadow-lg text-lg font-semibold">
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
import Link from "next/link";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import ScrollAnimation from "../../../components/ScrollAnimation";
import ImagePlaceholder from "../../../components/ImagePlaceholder";

export default function Instrumentation() {
  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <ScrollAnimation>
              <h1 className="text-4xl md:text-6xl font-bold">Instrumentation</h1>
            </ScrollAnimation>
          </div>
        </section>

        {/* Content */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollAnimation>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-10 text-center">Instrumentation Solutions</h2>
            </ScrollAnimation>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <ScrollAnimation delay={200} type="fade-left">
                <div className="text-gray-700 leading-relaxed space-y-6 text-lg">
                  <p>Our instrumentation division supplies precision measurement and control instruments for industrial processes. We offer flow meters, pressure gauges, temperature sensors, level transmitters, and control valves.</p>
                  <p>All instrumentation products are sourced from reputable manufacturers and calibrated to ensure accurate and reliable performance in demanding industrial environments.</p>
                </div>
              </ScrollAnimation>
              <ScrollAnimation delay={300} type="fade-right">
                <ImagePlaceholder className="w-full h-[300px]" text="Instrumentation Image" />
              </ScrollAnimation>
            </div>

            {/* CTA */}
            <ScrollAnimation delay={400}>
              <div className="mt-16 bg-gradient-to-r from-blue-50 to-indigo-50 p-10 rounded-2xl border border-blue-100 text-center">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Ready to Get Started?</h3>
                <p className="text-gray-700 mb-8 max-w-2xl mx-auto text-lg">Contact us today for a customized quote and let us help you with your instrumentation needs.</p>
                <Link href="/supply-division/online-purchase" className="inline-block bg-blue-700 text-white px-10 py-4 rounded-xl hover:bg-blue-800 transition-all duration-300 hover:shadow-lg text-lg font-semibold">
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

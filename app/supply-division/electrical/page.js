import Link from "next/link";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import ScrollAnimation from "../../../components/ScrollAnimation";
import ImagePlaceholder from "../../../components/ImagePlaceholder";

export default function Electrical() {
  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <ScrollAnimation>
              <h1 className="text-4xl md:text-6xl font-bold">Electrical</h1>
            </ScrollAnimation>
          </div>
        </section>

        {/* Content */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollAnimation>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-10 text-center">Electrical Solutions</h2>
            </ScrollAnimation>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <ScrollAnimation delay={200} type="fade-left">
                <div className="text-gray-700 leading-relaxed space-y-6 text-lg">
                  <p>We provide a comprehensive range of electrical products and solutions for industrial applications. Our offerings include electrical panels, switchgear, cables, wiring devices, and more from leading manufacturers.</p>
                  <p>All our electrical products meet international quality standards and are suitable for use in oil, gas, petrochemical, and other industrial sectors.</p>
                </div>
              </ScrollAnimation>
              <ScrollAnimation delay={300} type="fade-right">
                <ImagePlaceholder className="w-full h-[300px]" text="Electrical Products Image" />
              </ScrollAnimation>
            </div>

            {/* CTA */}
            <ScrollAnimation delay={400}>
              <div className="mt-16 bg-gradient-to-r from-blue-50 to-indigo-50 p-10 rounded-2xl border border-blue-100 text-center">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Ready to Get Started?</h3>
                <p className="text-gray-700 mb-8 max-w-2xl mx-auto text-lg">Contact us today for a customized quote and let us help you with your electrical supply needs.</p>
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

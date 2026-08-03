import Link from "next/link";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import ScrollAnimation from "../../../components/ScrollAnimation";
import ImagePlaceholder from "../../../components/ImagePlaceholder";

export default function StructuralSteel() {
  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-gray-900 via-red-900 to-gray-900 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <ScrollAnimation>
              <h1 className="text-4xl md:text-6xl font-bold">Structural Steel</h1>
            </ScrollAnimation>
          </div>
        </section>

        {/* Content */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollAnimation>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-10 text-center">Structural Steel Solutions</h2>
            </ScrollAnimation>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <ScrollAnimation delay={200} type="fade-left">
                <div className="text-gray-700 leading-relaxed space-y-6 text-lg">
                  <p>We supply and fabricate structural steel components for industrial and commercial construction projects. Our structural steel products include beams, columns, plates, and custom fabricated structures.</p>
                  <p>All structural steel is fabricated to meet engineering specifications and industry standards, ensuring safety and durability for your construction projects.</p>
                </div>
              </ScrollAnimation>
              <ScrollAnimation delay={300} type="fade-right">
                <ImagePlaceholder className="w-full h-[300px]" text="Structural Steel Image" />
              </ScrollAnimation>
            </div>

            {/* CTA */}
            <ScrollAnimation delay={400}>
              <div className="mt-16 bg-gradient-to-r from-red-50 to-orange-50 p-10 rounded-2xl border border-red-100 text-center">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Ready to Get Started?</h3>
                <p className="text-gray-700 mb-8 max-w-2xl mx-auto text-lg">Contact us today for a customized quote and let us help you with your structural steel needs.</p>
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

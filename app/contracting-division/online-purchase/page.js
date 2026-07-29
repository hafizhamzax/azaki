import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import ScrollAnimation from "../../../components/ScrollAnimation";

export default function OnlinePurchase() {
  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <ScrollAnimation>
              <h1 className="text-4xl md:text-6xl font-bold">Request a Quote</h1>
            </ScrollAnimation>
          </div>
        </section>

        {/* Content */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollAnimation>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-10 text-center">Get in Touch with Us</h2>
            </ScrollAnimation>
            <ScrollAnimation delay={200}>
              <div className="max-w-4xl mx-auto text-gray-700 leading-relaxed space-y-6 text-lg">
                <p>For inquiries about our contracting services, please contact our team. We provide competitive pricing and detailed proposals for all your industrial contracting needs.</p>
                <p>Contact us at sales@maazjub.com or call us at +966 13 341 5364 to discuss your project requirements and get a customized quote.</p>
              </div>
            </ScrollAnimation>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

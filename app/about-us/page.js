import Image from "next/image";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ScrollAnimation from "../../components/ScrollAnimation";

export default function AboutUs() {
  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-gray-900 via-red-900 to-gray-900 text-white py-20 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-96 h-96 bg-red-500 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <ScrollAnimation>
              <div className="inline-block bg-red-700 px-4 py-1.5 rounded mb-5">
                <span className="text-white text-sm font-semibold tracking-widest uppercase">Who We Are</span>
              </div>
            </ScrollAnimation>
            <ScrollAnimation delay={100}>
              <h1 className="text-4xl md:text-6xl font-extrabold">About Us</h1>
            </ScrollAnimation>
          </div>
        </section>

        {/* Intro with Image */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <ScrollAnimation>
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                    Trusted Partner In Industrial Supplies, Installation, Testing, Commissioning & Fabrication
                  </h2>
                  <div className="w-16 h-1 bg-red-700 mb-8"></div>
                  <div className="text-gray-700 leading-relaxed space-y-6 text-lg">
                    <p>
                      HX Trading & Contracting Co. is a young and ambitious Pakistani company dedicated to serving the nation&apos;s growing industrial needs. We provide materials and services with advanced technology and competitive pricing while ensuring the highest standards of quality, safety, and environmental protection.
                    </p>
                    <p>
                      We specialize in meeting the electrical, instrumentation, mechanical, and fabrication requirements of the petrochemical, energy, oil & gas, and power generation sectors across Pakistan.
                    </p>
                    <p>
                      Our company partners with globally recognized brands including ABB, Siemens, Eaton, Schneider Electric, Mitsubishi, Hitachi, and more — bringing world-class products to Pakistani industries.
                    </p>
                    <p>
                      As a growing startup, we are actively building relationships with major Pakistani organizations including OGDCL, PSO, SSGC, WAPDA, FESCO, and other government departments and multinational companies operating in Pakistan.
                    </p>
                  </div>
                </div>
              </ScrollAnimation>
              <ScrollAnimation delay={300} type="fade-right">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl group" style={{ minHeight: '400px' }}>
                  <Image
                    src="/about-image.png"
                    alt="Industrial facility"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover w-full group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollAnimation>
              <div className="text-center mb-4">
                <div className="inline-block bg-red-700 px-4 py-1.5 rounded mb-5">
                  <span className="text-white text-sm font-semibold tracking-widest uppercase">Our Purpose</span>
                </div>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-16 text-center">Mission & Vision</h2>
            </ScrollAnimation>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <ScrollAnimation delay={300} type="fade-left">
                <div className="bg-white p-10 rounded-2xl shadow-xl border-t-4 border-red-700 hover-lift h-full">
                  <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center mb-6">
                    <svg className="w-7 h-7 text-red-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Vision</h3>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Our vision is to become Pakistan&apos;s leading industrial supply and contracting company. We are committed to serving our customers with an unwavering focus on satisfaction, guiding every decision and action we take. We strive to make our services easy to access and use, consistently delivering on our promises and exceeding expectations.
                  </p>
                </div>
              </ScrollAnimation>
              <ScrollAnimation delay={500} type="fade-right">
                <div className="bg-white p-10 rounded-2xl shadow-xl border-t-4 border-red-700 hover-lift h-full">
                  <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center mb-6">
                    <svg className="w-7 h-7 text-red-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Mission</h3>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Our mission is to provide dedicated service to our customers with the best quality products to satisfy their needs. Our commitment to honesty, reliability, and supplying world-class quality products drives us to achieve customer satisfaction every day. We aim to contribute to Pakistan&apos;s industrial growth in the best possible way.
                  </p>
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollAnimation>
              <div className="text-center mb-4">
                <div className="inline-block bg-red-700 px-4 py-1.5 rounded mb-5">
                  <span className="text-white text-sm font-semibold tracking-widest uppercase">Why HX Trading</span>
                </div>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center">Why Choose Us?</h2>
            </ScrollAnimation>
            <ScrollAnimation delay={100}>
              <p className="text-center text-gray-600 max-w-3xl mx-auto mb-16 text-lg">
                As a fresh startup with big ambitions, we bring energy, flexibility, and a customer-first approach to every project.
              </p>
            </ScrollAnimation>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: "🚀", title: "Fresh & Agile", desc: "A startup mindset means faster decisions and flexible solutions" },
                { icon: "🌍", title: "Global Brands", desc: "Authorized partnerships with 20+ world-class brands" },
                { icon: "💰", title: "Competitive Pricing", desc: "Best prices without compromising on quality" },
                { icon: "🤝", title: "Customer First", desc: "Your satisfaction is our top priority, always" },
              ].map((item, index) => (
                <ScrollAnimation key={index} delay={200 + index * 100} type="scale">
                  <div className="bg-gray-50 p-8 rounded-2xl shadow-lg hover-lift text-center h-full border border-gray-100">
                    <span className="text-4xl mb-4 block">{item.icon}</span>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                    <p className="text-gray-600">{item.desc}</p>
                  </div>
                </ScrollAnimation>
              ))}
            </div>
          </div>
        </section>

        {/* Work Process */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollAnimation>
              <div className="text-center mb-4">
                <div className="inline-block bg-red-700 px-4 py-1.5 rounded mb-5">
                  <span className="text-white text-sm font-semibold tracking-widest uppercase">How We Work</span>
                </div>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">Our Proven Process</h2>
            </ScrollAnimation>
            <ScrollAnimation delay={200}>
              <p className="text-center text-gray-600 max-w-3xl mx-auto mb-16 text-lg">
                We believe in delivering excellence through a clear and structured approach. From understanding client needs to providing tailored solutions, our process ensures quality, reliability, and customer satisfaction at every stage.
              </p>
            </ScrollAnimation>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { step: "1", title: "Discover", desc: "Understand client requirements", icon: "🔍" },
                { step: "2", title: "Plan", desc: "Develop comprehensive solution", icon: "📋" },
                { step: "3", title: "Execute", desc: "Implement with precision", icon: "⚡" },
                { step: "4", title: "Support", desc: "Provide ongoing assistance", icon: "🛡️" },
              ].map((item, index) => (
                <ScrollAnimation key={index} delay={300 + index * 100} type="scale">
                  <div className="bg-white p-8 rounded-2xl shadow-lg hover-lift border-t-4 border-red-700 text-center relative">
                    <span className="text-3xl mb-3 block">{item.icon}</span>
                    <div className="w-10 h-10 bg-red-700 rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-4">
                      {item.step}
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                    <p className="text-gray-600 text-lg">{item.desc}</p>
                  </div>
                </ScrollAnimation>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
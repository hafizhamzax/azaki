import Link from "next/link";
import Image from "next/image";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollAnimation from "../components/ScrollAnimation";
import LogoScroll from "../components/LogoScroll";

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <Navbar />

      <main className="flex-1">

        {/* Hero Section */}
        <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
          {/* Background Image */}
          <Image
            src="/hero-bg.png"
            alt="Industrial electrical substation"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30 z-10"></div>
          {/* Red accent bar at bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-red-700 z-20"></div>

          <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
            <ScrollAnimation>
              <div className="inline-block bg-red-700 px-4 py-1.5 rounded mb-6">
                <span className="text-white text-sm font-semibold tracking-widest uppercase">Jadeer Certified · ISO 9001:2015 · ISO 45001:2018</span>
              </div>
            </ScrollAnimation>
            <ScrollAnimation delay={100}>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight max-w-3xl">
                ALazzaz Trading &<br />Contracting Co.
              </h1>
            </ScrollAnimation>
            <ScrollAnimation delay={200}>
              <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl leading-relaxed">
                Building Excellence, Powered by Innovation
              </p>
            </ScrollAnimation>
            <ScrollAnimation delay={300}>
              <div className="flex flex-wrap gap-4 mb-16">
                <Link
                  href="/about-us"
                  className="bg-red-700 hover:bg-red-800 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5"
                >
                  Learn More
                </Link>
                <Link
                  href="/contact-us"
                  className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border border-white/40 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:-translate-y-0.5"
                >
                  Contact Us
                </Link>
              </div>
            </ScrollAnimation>

            {/* Stat cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-2xl">
              {[
                { number: "35+", label: "Years of Experience" },
                { number: "50+", label: "Global Brands" },
                { number: "100+", label: "Pre-Qualified Clients" },
              ].map((stat, i) => (
                <ScrollAnimation key={i} delay={400 + i * 100} type="scale">
                  <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 text-center hover:bg-white/15 transition-all duration-300">
                    <p className="text-4xl font-extrabold text-red-400 mb-1">{stat.number}</p>
                    <p className="text-gray-200 text-sm font-medium">{stat.label}</p>
                  </div>
                </ScrollAnimation>
              ))}
            </div>
          </div>
        </section>

        {/* About Us Section */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <ScrollAnimation delay={100} type="fade-left">
                <div>
                  <div className="inline-block bg-red-700 px-4 py-1.5 rounded mb-5">
                    <span className="text-white text-sm font-semibold tracking-widest uppercase">About Us</span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
                    Trusted Partner in Industrial Solutions
                  </h2>
                  <div className="w-16 h-1 bg-red-700 mb-8"></div>
                  <div className="text-gray-700 leading-relaxed space-y-5 text-lg">
                    <p>
                      Alazzaz Trading & Contracting Co. is a trusted supplier of electrical, instrumentation,
                      mechanical, and fabrication solutions for the oil, gas, and petrochemical sectors.
                    </p>
                    <p>
                      We are a Pre-Qualified Vendor with SEC, Saudi Aramco, Sabic, Royal Commission,
                      Ma&apos;aden, Marafiq, Government Departments and all Reputed Local and Multinational
                      Companies. Alazzaz has a large number of product portfolios with major focus on
                      brands like General Electric, Eaton, ABB, Siemens, Mitsubishi, Hitachi, Westinghouse
                      and Cooper Crouse-Hinds.
                    </p>
                  </div>
                  {/* Stats row */}
                  <div className="flex gap-10 mt-10">
                    {[
                      { number: "35+", label: "Years Experience" },
                      { number: "50+", label: "Global Brands" },
                      { number: "100+", label: "Clients" },
                    ].map((s, i) => (
                      <div key={i} className="text-center">
                        <p className="text-3xl font-extrabold text-red-700">{s.number}</p>
                        <p className="text-gray-500 text-sm mt-1">{s.label}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-10">
                    <Link
                      href="/about-us"
                      className="inline-block bg-red-700 text-white px-8 py-4 rounded-lg hover:bg-red-800 transition-all duration-300 font-semibold hover:shadow-lg hover:-translate-y-0.5"
                    >
                      Learn More About Us
                    </Link>
                  </div>
                </div>
              </ScrollAnimation>

              <ScrollAnimation delay={300} type="fade-right">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                  <Image
                    src="/about-image.png"
                    alt="Industrial electrical transformer substation"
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

        {/* Services / Divisions Section */}
        <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollAnimation>
              <div className="text-center mb-4">
                <div className="inline-block bg-red-700 px-4 py-1.5 rounded mb-5">
                  <span className="text-white text-sm font-semibold tracking-widest uppercase">Our Services</span>
                </div>
              </div>
            </ScrollAnimation>
            <ScrollAnimation delay={100}>
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 text-center">
                What We Offer
              </h2>
            </ScrollAnimation>
            <ScrollAnimation delay={200}>
              <p className="text-center text-gray-600 max-w-3xl mx-auto mb-16 text-lg">
                At ALazzaz Trading & Contracting Co., we deliver end-to-end industrial solutions through two core service divisions.
              </p>
            </ScrollAnimation>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Supply Division */}
              <ScrollAnimation delay={300} type="fade-left">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover-lift group">
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src="/supply-division.png"
                      alt="Supply Division - Industrial manufacturing"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      <Link href="/supply-division/electrical" className="hover:text-red-700 transition-colors">
                        Supply Division
                      </Link>
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      Our Supply Division provides a wide range of high-quality products, including
                      Electrical, Instrumental, Mechanical, Cables, Fabrication, and Structural Steel.
                      Every product is sourced and supplied to meet the highest international standards.
                    </p>
                    <Link
                      href="/supply-division/electrical"
                      className="inline-flex items-center mt-6 text-red-700 font-semibold hover:text-red-900 transition-colors gap-2"
                    >
                      View Products
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </ScrollAnimation>

              {/* Contracting Division */}
              <ScrollAnimation delay={400} type="fade-right">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover-lift group">
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src="/contracting-division.png"
                      alt="Contracting Division - Petrochemical plant"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      <Link href="/contracting-division/field-services-plant-services" className="hover:text-red-700 transition-colors">
                        Contracting Division
                      </Link>
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      Our Contracting Division offers expert Field Services, backed by technical excellence
                      and industry experience. From retrofit, installation and commissioning of current projects
                      and ongoing maintenance projects.
                    </p>
                    <Link
                      href="/contracting-division/field-services-plant-services"
                      className="inline-flex items-center mt-6 text-red-700 font-semibold hover:text-red-900 transition-colors gap-2"
                    >
                      Learn More
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </section>

        {/* Quality & Reliability — Split Banner Section (like reference) */}
        <section className="flex flex-col lg:flex-row min-h-[420px]">
          {/* Left: Image */}
          <div className="relative flex-1 min-h-[280px] lg:min-h-0">
            <Image
              src="/quality-banner.png"
              alt="Offshore oil rig"
              fill
              sizes="50vw"
              className="object-cover object-center"
            />
          </div>
          {/* Right: Red panel */}
          <div className="bg-red-700 flex-1 flex flex-col justify-center px-12 py-16">
            <ScrollAnimation delay={100}>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 leading-tight">
                Committed to Quality<br />& Reliability
              </h2>
              <div className="w-14 h-1 bg-white/60 mb-8"></div>
            </ScrollAnimation>
            <ScrollAnimation delay={200}>
              <p className="text-white/90 text-lg leading-relaxed mb-10 max-w-md">
                ALazzaz Trading & Contracting Co., our focus is on delivering products and services
                that meet the highest standards of quality, safety, and performance. We combine advanced
                technology, strict quality controls, and skilled expertise.
              </p>
            </ScrollAnimation>
            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: "🏆", title: "Quality Assured" },
                { icon: "🤝", title: "Trusted Partnerships" },
                { icon: "⚙️", title: "Advanced Technology" },
                { icon: "🚚", title: "On-Time Delivery" },
              ].map((item, i) => (
                <ScrollAnimation key={i} delay={300 + i * 80} type="scale">
                  <div className="flex items-center gap-3 text-white">
                    <span className="text-2xl">{item.icon}</span>
                    <span className="font-semibold">{item.title}</span>
                  </div>
                </ScrollAnimation>
              ))}
            </div>
          </div>
        </section>

        {/* Company Logos / Trusted Brands Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollAnimation>
              <div className="text-center mb-4">
                <div className="inline-block bg-red-700 px-4 py-1.5 rounded mb-5">
                  <span className="text-white text-sm font-semibold tracking-widest uppercase">Our Partners</span>
                </div>
              </div>
            </ScrollAnimation>
            <ScrollAnimation delay={100}>
              <h2 className="text-4xl font-extrabold text-gray-900 mb-4 text-center">
                Trusted Global Brands
              </h2>
            </ScrollAnimation>
            <ScrollAnimation delay={200}>
              <p className="text-center text-gray-500 max-w-2xl mx-auto mb-12 text-lg">
                We partner with the world&apos;s leading industrial brands to deliver the highest quality products.
              </p>
            </ScrollAnimation>
            {/* Scrolling logo strip */}
            <LogoScroll />
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollAnimation>
              <div className="text-center mb-4">
                <div className="inline-block bg-red-700 px-4 py-1.5 rounded mb-5">
                  <span className="text-white text-sm font-semibold tracking-widest uppercase">Testimonials</span>
                </div>
              </div>
            </ScrollAnimation>
            <ScrollAnimation delay={100}>
              <h2 className="text-4xl font-extrabold text-gray-900 mb-12 text-center">
                Words from Clients
              </h2>
            </ScrollAnimation>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  name: "Zarah",
                  role: "Project Manager, Saudi Aramco",
                  text: "We appreciate the professionalism and technical expertise of the Alazzaz team. Their products and services meet the highest industry standards and ensure smooth project execution.",
                  rating: 5,
                },
                {
                  name: "Abdullaha",
                  role: "Procurement Lead, SABIC",
                  text: "Alazzaz Pre-Q Trading has been a reliable partner for our projects. Their commitment to quality and timely delivery has consistently exceeded our expectations.",
                  rating: 5,
                },
                {
                  name: "Zayeed",
                  role: "Engineering Director, SEC",
                  text: "From design support to fabrication and supply, Alazzaz Pre-Q Trading has delivered excellence at every stage. We value their dedication and look forward to continuing our partnership.",
                  rating: 5,
                },
              ].map((testimonial, index) => (
                <ScrollAnimation
                  key={index}
                  delay={200 + index * 100}
                  type={index === 0 ? "fade-left" : index === 1 ? "fade-up" : "fade-right"}
                >
                  <div className="bg-white p-8 rounded-2xl shadow-lg hover-lift h-full flex flex-col border-t-4 border-red-700">
                    {/* Stars */}
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: testimonial.rating }).map((_, j) => (
                        <svg key={j} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <p className="text-gray-700 italic mb-6 flex-1 text-lg leading-relaxed">
                      &ldquo;{testimonial.text}&rdquo;
                    </p>
                    <div>
                      <p className="font-bold text-gray-900 text-lg">{testimonial.name}</p>
                      <p className="text-red-700 text-sm font-medium mt-0.5">{testimonial.role}</p>
                    </div>
                  </div>
                </ScrollAnimation>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-96 h-96 bg-red-600 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-600 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl"></div>
          </div>
          <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
            <ScrollAnimation>
              <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
                Ready to Work Together?
              </h2>
            </ScrollAnimation>
            <ScrollAnimation delay={100}>
              <p className="text-gray-300 text-xl mb-10 max-w-2xl mx-auto">
                Get in touch with our team to discuss your industrial supply and contracting needs.
              </p>
            </ScrollAnimation>
            <ScrollAnimation delay={200}>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  href="/contact-us"
                  className="bg-red-700 hover:bg-red-800 text-white px-10 py-4 rounded-xl font-semibold text-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-0.5"
                >
                  Contact Us Today
                </Link>
                <Link
                  href="/projects"
                  className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/30 px-10 py-4 rounded-xl font-semibold text-lg transition-all duration-300 hover:-translate-y-0.5"
                >
                  View Our Projects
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

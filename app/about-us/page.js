import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ScrollAnimation from "../../components/ScrollAnimation";

export default function AboutUs() {
  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <ScrollAnimation>
              <h1 className="text-4xl md:text-6xl font-bold">About Us</h1>
            </ScrollAnimation>
          </div>
        </section>

        {/* Intro */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollAnimation>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center">Trusted Partner In Industrial Supplies, Installation, Testing, Commissioning & Fabrication</h2>
            </ScrollAnimation>
            <ScrollAnimation delay={200}>
              <div className="max-w-4xl mx-auto text-gray-700 leading-relaxed space-y-6 text-lg">
                <p>
                  Alazzaz is a company having interest in diversified areas to the development of nation, by providing the Material & Services with advance technology and competitive price by ensuring the highest standards of quality, safety and environmental protection.
                </p>
                <p>
                  Alazzaz is serving the material requirements of all Electrical, Instrumentation, Mechanical & Special Fabrication requirements of Petrochemical, Gas & Oil Industry in a highly, competitive manner.
                </p>
                <p>
                  Alazzaz specializes in Fabrication. We have our fabrication facility with state-of-the-art technology and highly skilled workforce. We provide timely custom fabrication solutions to the clients.
                </p>
                <p>
                  We are a Pre-Qualified Vendor with SEC, Saudi Aramco, Sabic, Royal Commission, Ma’aden, Marafiq, Government Departments and all the Reputed Local and Multinational Companies and many more. Alazzaz has a large number of product portfolios with major focus on the brand names like General Electric, Eaton, ABB, Siemens, Mitsubishi, Hitachi, Westinghouse and Cooper Crouse-Hinds.
                </p>
              </div>
            </ScrollAnimation>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollAnimation>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-16 text-center">Mission & Vision</h2>
            </ScrollAnimation>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <ScrollAnimation delay={300} type="fade-left">
                <div className="bg-white p-10 rounded-2xl shadow-xl border-t-4 border-blue-700">
                  <h3 className="text-2xl md:text-3xl font-bold text-blue-700 mb-6">Vision</h3>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Our vision is clear: We are committed to serving our customers. At the heart of our vision lies an unwavering focus on customer satisfaction, guiding every decision and action we take. Our values define the behaviors and principles that empower us to turn this vision into reality. To achieve this, we foster a collaborative mindset where every team member works together to ensure a seamless experience. We strive to make our services easy to access and use, consistently delivering on our promises and exceeding expectations.
                  </p>
                </div>
              </ScrollAnimation>
              <ScrollAnimation delay={500} type="fade-right">
                <div className="bg-white p-10 rounded-2xl shadow-xl border-t-4 border-blue-700">
                  <h3 className="text-2xl md:text-3xl font-bold text-blue-700 mb-6">Mission</h3>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Our mission is in providing a dedicated service to our customers with best quality products to satisfy their needs. Our commitment to honesty, reliability and supplying world class quality products has constantly helped to achieve customer satisfaction. Our aim is to serve this world in the best possible way and we will surely make it.
                  </p>
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </section>

        {/* Work Process */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollAnimation>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">Our Proven Process</h2>
            </ScrollAnimation>
            <ScrollAnimation delay={200}>
              <p className="text-center text-gray-600 max-w-3xl mx-auto mb-16 text-lg">
                We believe in delivering excellence through a clear and structured approach. From understanding client needs to providing tailored solutions, our process ensures quality, reliability, and customer satisfaction at every stage.
              </p>
            </ScrollAnimation>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { step: "1", title: "Discover", desc: "Understand client requirements" },
                { step: "2", title: "Plan", desc: "Develop comprehensive solution" },
                { step: "3", title: "Execute", desc: "Implement with precision" },
                { step: "4", title: "Support", desc: "Provide ongoing assistance" },
              ].map((item, index) => (
                <ScrollAnimation key={index} delay={300 + index * 100} type="scale">
                  <div className="bg-white p-8 rounded-2xl shadow-lg hover-lift border-t-4 border-blue-700 text-center">
                    <div className="text-6xl font-bold text-blue-700 mb-4">{item.step}</div>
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
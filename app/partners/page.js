import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ScrollAnimation from "../../components/ScrollAnimation";

export default function Partners() {
  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main className="flex-1">
        <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <ScrollAnimation>
              <h1 className="text-4xl md:text-5xl font-bold">Our Partners</h1>
            </ScrollAnimation>
          </div>
        </section>
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollAnimation>
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Building Trust Through Quality & Innovation</h2>
            </ScrollAnimation>
            <ScrollAnimation delay={200}>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
                {[
                  "General Electric", "Eaton", "ABB", "Siemens", "Mitsubishi", 
                  "Hitachi", "Westinghouse", "Cooper Crouse-Hinds"
                ].map((brand, index) => (
                  <div key={index} className="bg-gray-50 p-6 rounded-lg shadow-md flex items-center justify-center">
                    <p className="text-gray-700 font-semibold text-center">{brand}</p>
                  </div>
                ))}
              </div>
            </ScrollAnimation>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
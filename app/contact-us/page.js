import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ScrollAnimation from "../../components/ScrollAnimation";

export default function ContactUs() {
  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main className="flex-1">
        <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <ScrollAnimation>
              <h1 className="text-4xl md:text-5xl font-bold">Contact Us</h1>
            </ScrollAnimation>
          </div>
        </section>
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollAnimation>
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Our Branches</h2>
            </ScrollAnimation>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <ScrollAnimation delay={200}>
                <div className="bg-white p-8 rounded-lg shadow-md">
                  <h3 className="text-2xl font-bold text-blue-700 mb-4">Dammam</h3>
                  <p className="text-gray-700 mb-2 font-semibold">Headquarters</p>
                  <p className="text-gray-600 mb-4">Salman Al Farisi St, Al Khalidiyyah Al Janubiyyah<br/>Dhahran 32226, Saudi Arabia</p>
                  <p className="text-gray-700 mb-1">
                    Tel: <a href="tel:+966133415364" className="text-blue-700 hover:underline">+966 13 341 5364</a>
                  </p>
                  <p className="text-gray-700 mb-1">Fax: +966 13 341 5637</p>
                  <p className="text-gray-700">
                    Email: <a href="mailto:sales@maazjub.com" className="text-blue-700 hover:underline">sales@maazjub.com</a>
                  </p>
                </div>
              </ScrollAnimation>
              <ScrollAnimation delay={400}>
                <div className="bg-white p-8 rounded-lg shadow-md">
                  <h3 className="text-2xl font-bold text-blue-700 mb-4">Jubail</h3>
                  <p className="text-gray-600 mb-4">Street 120<br/>2nd Support Industrial Area Jubail 35724<br/>Saudi Arabia</p>
                  <p className="text-gray-700 mb-1">
                    Tel: <a href="tel:+966133415364" className="text-blue-700 hover:underline">+966 13 341 5364</a>
                  </p>
                  <p className="text-gray-700 mb-1">Fax: +966 13 341 5637</p>
                  <p className="text-gray-700">
                    Email: <a href="mailto:sales@maazjub.com" className="text-blue-700 hover:underline">sales@maazjub.com</a>
                  </p>
                </div>
              </ScrollAnimation>
              <ScrollAnimation delay={600}>
                <div className="bg-white p-8 rounded-lg shadow-md">
                  <h3 className="text-2xl font-bold text-blue-700 mb-4">Yanbu</h3>
                  <p className="text-gray-600 mb-4">King Abdulaziz Road<br/>Yanbu AlBahr 46429<br/>Saudi Arabia</p>
                  <p className="text-gray-700 mb-1">
                    Tel: <a href="tel:+966143908862" className="text-blue-700 hover:underline">+966 14 390 8862</a>
                  </p>
                  <p className="text-gray-700 mb-1">Fax: +966 14 390 8863</p>
                  <p className="text-gray-700">
                    Email: <a href="mailto:sales@maazjub.com" className="text-blue-700 hover:underline">sales@maazjub.com</a>
                  </p>
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
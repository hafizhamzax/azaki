import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ScrollAnimation from "../../components/ScrollAnimation";

const projects = [
  {
    title: "E&I Package – OGDCL Exploration Site, Sindh",
    description: "HX Trading was awarded the procurement and supply contract for the complete Electrical & Instrumentation (E&I) package at an OGDCL exploration site in Sindh. Our scope included supply of utility service connections, grounding systems, raceway infrastructure, SCADA integration, fiber optic cabling, and leak detection systems.",
    category: "Energy",
  },
  {
    title: "SSGC Gas Pipeline Network – Karachi",
    description: "Supply of instrumentation and control system components for SSGC's gas distribution network expansion in Karachi. Including Uninterruptible Power Supplies, real-time monitoring systems, fault detection & alerts, and communication protocol integration (SNMP, Modbus, BACnet).",
    category: "Gas & Oil",
  },
  {
    title: "MV Cable Supply & Testing – WAPDA Grid Station, Punjab",
    description: "Supply and testing of 34.5KV Medium Voltage XLPE cables for WAPDA grid stations in Punjab. The project included cable supply, IR Megger Testing, HIPOT testing, and heat shrink termination kits.",
    category: "Power",
  },
  {
    title: "FESCO Substation Electrical Works",
    description: "Complete supply of electrical equipment for FESCO substation upgrades including cable trays, cable ways, lightning protection, grounding systems, MV cables, transformers, LV & MV panels, and motor connections.",
    category: "Power",
  },
  {
    title: "Textile Mill Electrical Infrastructure – Faisalabad",
    description: "Supply and installation support of complete electrical infrastructure for a newly built textile mill. Including cable laying, termination, panel boards, motor connections, and instrument junction boxes.",
    category: "Industrial",
  },
  {
    title: "Instrumentation Cable Supply – Engro Polymer Plant",
    description: "Supply of new instrument cables, RGS conduits with all required fittings and accessories for the re-routing and replacement project at Engro's polymer plant in Port Qasim.",
    category: "Petrochemical",
  },
  {
    title: "PLC Panel Supply – Food Processing Plant, Lahore",
    description: "Supply of air-conditioned PLC panels with input and output cable extensions for a major food processing plant's roller mill automation upgrade in Lahore.",
    category: "Industrial",
  },
  {
    title: "Power Cable Supply – Hub Industrial Area, Balochistan",
    description: "Supply of MV power cables, indoor end termination kits (Raychem heat shrink), and testing equipment for transformer connections at Hub Industrial Area facilities.",
    category: "Industrial",
  },
  {
    title: "Grounding System Supply – Port Qasim Industrial Zone",
    description: "Supply of grounding rods, networks, and complete earthing solutions for MV & LV panel installations at multiple facilities in the Port Qasim Industrial Zone.",
    category: "Industrial",
  },
  {
    title: "HVAC Panel Supply – Pharmaceutical Facility, Islamabad",
    description: "Supply and delivery of HVAC control panels including motor connection kits and termination accessories for a pharmaceutical company's new facility in Islamabad.",
    category: "Pharmaceutical",
  },
  {
    title: "E&I Equipment Supply – Cement Plant, D.G. Khan",
    description: "Complete supply of electrical & instrumentation equipment including cable trays, transformers, LV & MV panels, actuators, sensors, flow transmitters, and PLC controllers for a cement plant expansion.",
    category: "Industrial",
  },
  {
    title: "Fabrication Materials – Shipyard, Karachi",
    description: "Supply of structural steel, fabrication materials, and welding consumables for a shipyard project in Karachi. Delivered on tight timelines with full quality documentation.",
    category: "Marine",
  },
];

export default function Projects() {
  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-gray-900 via-red-900 to-gray-900 text-white py-20 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-500 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl"></div>
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <ScrollAnimation>
              <div className="inline-block bg-red-700 px-4 py-1.5 rounded mb-5">
                <span className="text-white text-sm font-semibold tracking-widest uppercase">Our Portfolio</span>
              </div>
            </ScrollAnimation>
            <ScrollAnimation delay={100}>
              <h1 className="text-4xl md:text-6xl font-extrabold mb-4">Our Projects</h1>
            </ScrollAnimation>
            <ScrollAnimation delay={200}>
              <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                Delivering quality industrial solutions across Pakistan — from energy and oil & gas to manufacturing and infrastructure.
              </p>
            </ScrollAnimation>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <ScrollAnimation key={index} delay={100 + index * 50}>
                  <div className="bg-white p-8 rounded-2xl shadow-lg hover-lift border-l-4 border-red-700 h-full">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="inline-block bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-semibold">
                        {project.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{project.title}</h3>
                    <p className="text-gray-700 leading-relaxed">{project.description}</p>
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
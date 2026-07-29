import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ScrollAnimation from "../../components/ScrollAnimation";

const projects = [
  {
    title: "Amiral-RC Jabeen (E&I Package) – Satorp-2",
    description: "Alazzaz has been awarded the Procurement & Construction (P&C) contract for the Gas Network at Jubail 2, Stage 4 – Phase 1. Our scope encompasses complete Electrical, Instrumentation, and Telecom (E&I) works. This includes the supply, installation, testing, and commissioning of utility service connections, grounding systems, raceway infrastructure, SCADA and DCS integration, fiber optic cabling, as well as sophisticated measurement and leak detection systems. Alazzaz is proud to deliver this critical infrastructure as part of the prestigious AMIRAL (SATORP-2) development."
  },
  {
    title: "The Yanbu Aramco Sinopec Refining Company (YASREF)",
    description: "Automation SOW: Installation of Uninterruptable power supplies in 54 data centers in different locations and integration in Building management system. Real-time UPS status monitoring (input/output voltage, frequency, battery status, load level, etc.). Fault detection & alerts (overload, battery failure, temperature rise, etc.). Battery health monitoring (charging cycles, estimated lifespan, replacement notifications). Power event logging (outages, voltage fluctuations, and anomalies). Communication protocols (SNMP, Modbus, BACnet, etc.) for remote monitoring."
  },
  {
    title: "Sendan",
    description: "Termination, IR Megger Testing & HIPOT Test for MV Cable 34.5 KV."
  },
  {
    title: "DSE Electrical Work for Feed Mill",
    description: "This project included the installation of cable ways, lightning, grounding, motors, panel boards, and instrument JBs. It also involved cable laying, cable termination, and the complete electrical and control work for a newly constructed feed mill."
  },
  {
    title: "MV Cable Replacement",
    description: "Cutting old cables from the existing duct bank and laying new cables. The work also included cable splicing and termination with PFISTERER plug-in and Raychem heat shrink terminations for MV cables, followed by testing and commissioning."
  },
  {
    title: "Repair of MV Cable 300/400 SQMM for Transformer",
    description: "Cutting old cables from an existing duct bank and laying new cables. The work involved cable splicing and termination using PFISTERER plug-in and Raychem heat shrink terminations, followed by testing and commissioning."
  },
  {
    title: "Re-Routing of Instrument Cable – Ethylene Plant",
    description: "Replacement of old instrument cables, installation and re-routing of new instrument cables, and installation of new RGS conduits with all required fittings and accessories."
  },
  {
    title: "Relocation of PLCs & Air-conditioned PLC Panels Installation for Roller Mills",
    description: "Relocated slave PLCs that were dismantled from 44 roller mills and installed them into combined air-conditioned panels with input and output cable extensions."
  },
  {
    title: "Delmon Edible Oil Mills Yanbu",
    description: "Installation of grounding rods and networks for MV & LV panels."
  },
  {
    title: "Yanbu National Petrochemical Company (Yansab)",
    description: "Laying, IR & HI-POT testing, and termination of MV cables."
  },
  {
    title: "Rerouting of Instrumentation Conduiting & Cabling",
    description: "Relocation of instrumentation panels, along with conduiting and cabling works for the upgrade of gas turbine stations."
  },
  {
    title: "Rabigh 3 Independent Water Project",
    description: "The laying, termination, testing, and glanding of power and instrument cables."
  },
  {
    title: "HVAC Panels Replacement",
    description: "The supply, installation, and replacement of an HVAC Panel, including motor connection and termination."
  },
  {
    title: "Marafiq TP-9",
    description: "Rehabilitation of workers’ locker rooms, bathrooms, and offices."
  },
  {
    title: "Repair of 34.5KV XLPE MV Cable for HDPE",
    description: "Removal and laying of a 12-loop cable between two transformers. It also included the installation of Raychem MV power cable indoor end termination kits and post-termination testing with VLF & IR."
  },
  {
    title: "Marafiq (Different Site)",
    description: "Installation of motorised shutter doors at various Marafiq site locations."
  },
  {
    title: "E&I Construction Works of Edible Oil Bottle Filling Plant",
    description: "Complete supply, installation, testing, and commissioning of electrical & instrumentation equipment. This included cable trays, cable ways, lightning, grounding, earthing, MV cables, transformers, LV & MV panels, motors, actuators, sensors, flow transmitters, PLC controllers, local stations, and slave PLC panels."
  },
  {
    title: "E&I Construction Works of Animal & Poultry Feed Mills",
    description: "Complete installation, testing, and commissioning of electrical & instrumentation equipment. This included cable trays, cable ways, lightning, grounding, earthing, MV cables, transformers, LV & MV panels, motors, actuators, sensors, flow transmitters, PLC controllers, local stations, and slave PLC panels."
  },
  {
    title: "E&I Construction Works of Downstream Extension MV/LV Substation Project of Soya-2",
    description: "Complete supply, installation, testing, and commissioning of MV substation panels, which included the installation, testing, oil filling, and commissioning of a 4.5 MVA transformer."
  }
];

export default function Projects() {
  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main className="flex-1">
        <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <ScrollAnimation>
              <h1 className="text-4xl md:text-5xl font-bold">Our Projects</h1>
            </ScrollAnimation>
          </div>
        </section>
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <ScrollAnimation key={index} delay={200 + index * 100}>
                  <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow">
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
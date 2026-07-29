'use client';

const brands = [
  { name: "General Electric", abbr: "GE", color: "#003087" },
  { name: "ABB", abbr: "ABB", color: "#FF000F" },
  { name: "Siemens", abbr: "⚡ Siemens", color: "#009999" },
  { name: "Eaton", abbr: "Eaton", color: "#001E62" },
  { name: "Mitsubishi Electric", abbr: "Mitsubishi", color: "#E60012" },
  { name: "Hitachi", abbr: "Hitachi", color: "#E60026" },
  { name: "Westinghouse", abbr: "Westinghouse", color: "#002B5C" },
  { name: "Cooper Crouse-Hinds", abbr: "Crouse-Hinds", color: "#CC0000" },
  { name: "Schneider Electric", abbr: "Schneider", color: "#3DCD58" },
  { name: "Emerson Electric", abbr: "Emerson", color: "#1B75BB" },
];

export default function LogoScroll() {
  // Duplicate for infinite scroll effect
  const allBrands = [...brands, ...brands];

  return (
    <div className="logo-scroll-wrapper relative overflow-hidden py-4">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

      <div className="logo-scroll-track flex gap-10 w-max">
        {allBrands.map((brand, i) => (
          <div
            key={i}
            className="flex-shrink-0 w-44 h-20 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col items-center justify-center px-4 hover:shadow-md hover:border-gray-300 transition-all duration-300 group cursor-default"
          >
            <div
              className="text-lg font-extrabold tracking-tight group-hover:opacity-80 transition-opacity"
              style={{ color: brand.color }}
            >
              {brand.abbr}
            </div>
            <div className="text-gray-400 text-xs mt-1 text-center">{brand.name}</div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .logo-scroll-track {
          animation: logo-scroll 35s linear infinite;
        }
        .logo-scroll-wrapper:hover .logo-scroll-track {
          animation-play-state: paused;
        }
        @keyframes logo-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}

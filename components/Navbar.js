'use client';
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [supplyOpen, setSupplyOpen] = useState(false);
  const [contractingOpen, setContractingOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-md"
          : "bg-white shadow-sm"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 flex-shrink-0">
            <Image
              src="/logo.png"
              alt="ALazzaz Trading & Contracting Co. Logo"
              fill
              sizes="40px"
              className="object-contain"
              priority
            />
          </div>
          <div className="hidden sm:block">
            <span className="text-gray-900 font-bold text-base leading-tight block">ALazzaz Trading</span>
            <span className="text-red-700 font-semibold text-xs block tracking-wide">&amp; Contracting Co.</span>
          </div>
        </Link>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-gray-700 hover:text-red-700 focus:outline-none p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-1 items-center">
          <Link
            href="/"
            className="text-gray-700 hover:text-red-700 hover:bg-red-50 transition-colors px-3 py-2 rounded-lg text-sm font-medium"
          >
            Home
          </Link>
          <Link
            href="/about-us"
            className="text-gray-700 hover:text-red-700 hover:bg-red-50 transition-colors px-3 py-2 rounded-lg text-sm font-medium"
          >
            About Us
          </Link>

          {/* Supply Division Dropdown */}
          <div className="relative">
            <button
              onMouseEnter={() => setSupplyOpen(true)}
              onMouseLeave={() => setSupplyOpen(false)}
              onClick={() => setSupplyOpen(!supplyOpen)}
              className="text-gray-700 hover:text-red-700 hover:bg-red-50 transition-colors px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-1"
            >
              Supply Division
              <svg
                className={`w-4 h-4 transition-transform duration-200 ${supplyOpen ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {supplyOpen && (
              <div
                onMouseEnter={() => setSupplyOpen(true)}
                onMouseLeave={() => setSupplyOpen(false)}
                className="absolute top-full left-0 mt-1 w-56 bg-white shadow-xl rounded-xl py-2 z-50 border border-gray-100 animate-fade-in"
              >
                {[
                  { href: "/supply-division/electrical", label: "Electrical" },
                  { href: "/supply-division/instrumentation", label: "Instrumentation" },
                  { href: "/supply-division/mechanical", label: "Mechanical" },
                  { href: "/supply-division/cables", label: "Cables" },
                  { href: "/supply-division/fabrication", label: "Fabrication" },
                  { href: "/supply-division/structural-steel", label: "Structural Steel" },
                  { href: "/supply-division/online-purchase", label: "Online Purchase" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-red-50 hover:text-red-700 transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Contracting Division Dropdown */}
          <div className="relative">
            <button
              onMouseEnter={() => setContractingOpen(true)}
              onMouseLeave={() => setContractingOpen(false)}
              onClick={() => setContractingOpen(!contractingOpen)}
              className="text-gray-700 hover:text-red-700 hover:bg-red-50 transition-colors px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-1"
            >
              Contracting Division
              <svg
                className={`w-4 h-4 transition-transform duration-200 ${contractingOpen ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {contractingOpen && (
              <div
                onMouseEnter={() => setContractingOpen(true)}
                onMouseLeave={() => setContractingOpen(false)}
                className="absolute top-full left-0 mt-1 w-72 bg-white shadow-xl rounded-xl py-2 z-50 border border-gray-100 animate-fade-in"
              >
                {[
                  { href: "/contracting-division/distributed-control-system", label: "Distributed Control System" },
                  { href: "/contracting-division/leak-detection-system-technologies", label: "Leak Detection System Technologies" },
                  { href: "/contracting-division/field-services-plant-services", label: "Field Services (Plant Services)" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-red-50 hover:text-red-700 transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/projects"
            className="text-gray-700 hover:text-red-700 hover:bg-red-50 transition-colors px-3 py-2 rounded-lg text-sm font-medium"
          >
            Projects
          </Link>
          <Link
            href="/partners"
            className="text-gray-700 hover:text-red-700 hover:bg-red-50 transition-colors px-3 py-2 rounded-lg text-sm font-medium"
          >
            Partners
          </Link>
          <Link
            href="/contact-us"
            className="bg-red-700 text-white hover:bg-red-800 transition-all duration-300 px-5 py-2 rounded-lg text-sm font-semibold ml-2 hover:shadow-md hover:-translate-y-0.5"
          >
            Contact Us
          </Link>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg absolute w-full left-0 z-40 max-h-[80vh] overflow-y-auto">
          <Link
            href="/"
            className="block py-3 px-4 text-gray-700 hover:text-red-700 hover:bg-red-50 border-b border-gray-100 text-sm font-medium"
            onClick={() => setMobileMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            href="/about-us"
            className="block py-3 px-4 text-gray-700 hover:text-red-700 hover:bg-red-50 border-b border-gray-100 text-sm font-medium"
            onClick={() => setMobileMenuOpen(false)}
          >
            About Us
          </Link>

          <div className="py-2 border-b border-gray-100">
            <div className="font-semibold text-gray-900 px-4 py-1 text-sm">Supply Division</div>
            <div className="pl-6 space-y-1 py-1">
              {[
                { href: "/supply-division/electrical", label: "Electrical" },
                { href: "/supply-division/instrumentation", label: "Instrumentation" },
                { href: "/supply-division/mechanical", label: "Mechanical" },
                { href: "/supply-division/cables", label: "Cables" },
                { href: "/supply-division/fabrication", label: "Fabrication" },
                { href: "/supply-division/structural-steel", label: "Structural Steel" },
                { href: "/supply-division/online-purchase", label: "Online Purchase" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block py-1.5 text-sm text-gray-600 hover:text-red-700"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="py-2 border-b border-gray-100">
            <div className="font-semibold text-gray-900 px-4 py-1 text-sm">Contracting Division</div>
            <div className="pl-6 space-y-1 py-1">
              {[
                { href: "/contracting-division/distributed-control-system", label: "Distributed Control System" },
                { href: "/contracting-division/leak-detection-system-technologies", label: "Leak Detection System Technologies" },
                { href: "/contracting-division/field-services-plant-services", label: "Field Services (Plant Services)" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block py-1.5 text-sm text-gray-600 hover:text-red-700"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <Link href="/projects" className="block py-3 px-4 text-gray-700 hover:text-red-700 hover:bg-red-50 border-b border-gray-100 text-sm font-medium" onClick={() => setMobileMenuOpen(false)}>Projects</Link>
          <Link href="/partners" className="block py-3 px-4 text-gray-700 hover:text-red-700 hover:bg-red-50 border-b border-gray-100 text-sm font-medium" onClick={() => setMobileMenuOpen(false)}>Partners</Link>
          <div className="p-4">
            <Link
              href="/contact-us"
              className="block text-center bg-red-700 text-white py-3 rounded-xl font-semibold hover:bg-red-800 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
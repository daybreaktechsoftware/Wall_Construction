import { Mail, Menu, Phone, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <>
      {/* Fixed Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md transition-all duration-300 mb-4">
        {/* Top Contact Bar */}
        <div className="bg-blue-600 text-white py-1.5 mb-1">
          <div className="container mx-auto px-4 flex justify-end items-center gap-4 text-sm">
            <a
              href="tel:+270837760070"
              className="flex items-center gap-1.5 hover:text-blue-100 transition-colors"
            >
              <Phone size={15} />
              <span>+27 083 776 0070</span>
            </a>
            <a
              href="mailto:info@wallconstruction.com"
              className="flex items-center gap-1.5 hover:text-blue-100 transition-colors"
            >
              <Mail size={15} />
              <span>info@wallconstruction.com</span>
            </a>
          </div>
        </div>

        {/* Navigation */}
        <nav className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo + Title */}
            <div className="flex items-center gap-3">
              <img
                src="/image copy.png"
                alt="Wall Construction"
                className="h-12 w-auto"
              />
              <h1 className="text-xl font-semibold text-gray-800 tracking-tight">
                Wall Construction
              </h1>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-6">
              <button
                onClick={() => scrollToSection("home")}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("projects")}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("testimonials")}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                Testimonials
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="bg-blue-600 text-white px-5 py-1.5 rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Get Quote
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden text-gray-700"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-3 pb-3 border-t pt-3">
              <div className="flex flex-col gap-3">
                <button
                  onClick={() => scrollToSection("home")}
                  className="text-gray-700 hover:text-blue-600 font-medium text-left"
                >
                  Home
                </button>
                <button
                  onClick={() => scrollToSection("services")}
                  className="text-gray-700 hover:text-blue-600 font-medium text-left"
                >
                  Services
                </button>
                <button
                  onClick={() => scrollToSection("projects")}
                  className="text-gray-700 hover:text-blue-600 font-medium text-left"
                >
                  Projects
                </button>
                <button
                  onClick={() => scrollToSection("about")}
                  className="text-gray-700 hover:text-blue-600 font-medium text-left"
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection("testimonials")}
                  className="text-gray-700 hover:text-blue-600 font-medium text-left"
                >
                  Testimonials
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="bg-blue-600 text-white px-5 py-1.5 rounded-lg hover:bg-blue-700 transition-colors font-medium text-left"
                >
                  Get Quote
                </button>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Spacer so content isn't hidden behind header */}
      <div className="pt-20"></div>
    </>
  );
}

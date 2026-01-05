import { useState } from "react";
import { Menu, Search } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../../assets/Logo.webp";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="p-4 sm:p-6" style={{ backgroundColor: "#1d2356" }}>
      <div className="max-w-7xl mx-auto bg-white rounded-full border border-gray-200 shadow-sm px-6 sm:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center cursor-pointer">
            <Link to="/">
              <img src={logo} alt="Cloveo Logo" className="h-8 sm:h-10" />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/home"
              className="text-gray-700 hover:text-gray-900 font-medium transition-colors no-underline"
            >
              Home
            </Link>
            <Link
              to="/tasks"
              className="text-gray-700 hover:text-gray-900 font-medium transition-colors no-underline"
            >
              All Task
            </Link>
            <Link
              to="/categories"
              className="text-gray-700 hover:text-gray-900 font-medium transition-colors no-underline"
            >
              Categories
            </Link>
            <Link
              to="/how-it-works"
              className="text-gray-700 hover:text-gray-900 font-medium transition-colors no-underline"
            >
              How it Works
            </Link>
            <Link
              to="/profit"
              className="text-gray-700 hover:text-gray-900 font-medium transition-colors no-underline"
            >
              Profit
            </Link>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            <Search className="w-5 h-5 text-gray-700 cursor-pointer hover:text-gray-900 transition-colors" />
            <button className="bg-blue-500 hover:bg-blue-600 text-white font-medium px-6 py-2.5 rounded-full transition-colors">
              Contact Us
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <Menu className="w-6 h-6 text-gray-900" />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-4 max-w-7xl mx-auto">
          <div className="bg-white rounded-3xl border border-gray-200 shadow-lg p-6">
            <nav className="flex flex-col gap-4">
              <Link
                to="/"
                className="text-gray-700 hover:text-gray-900 font-medium py-2 transition-colors no-underline"
              >
                Home
              </Link>
              <Link
                to="/tasks"
                className="text-gray-700 hover:text-gray-900 font-medium py-2 transition-colors no-underline"
              >
                All Task
              </Link>
              <Link
                to="/categories"
                className="text-gray-700 hover:text-gray-900 font-medium py-2 transition-colors no-underline"
              >
                Categories
              </Link>
              <Link
                to="/how-it-works"
                className="text-gray-700 hover:text-gray-900 font-medium py-2 transition-colors no-underline"
              >
                How it Works
              </Link>
              <Link
                to="/profit"
                className="text-gray-700 hover:text-gray-900 font-medium py-2 transition-colors no-underline"
              >
                Profit
              </Link>
              <div className="flex items-center gap-3 pt-2">
                <Search className="w-5 h-5 text-gray-700 cursor-pointer" />
                <button className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-medium px-6 py-3 rounded-full transition-colors">
                  Contact Us
                </button>
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}

import { useState } from "react";
import { Menu, Search } from "lucide-react";
import { Link } from "react-router-dom";
import herobg from "../../assets/herobbg.jpg";
import logo from "../../assets/Logo.webp";
import { Link as ScrollLink } from "react-scroll";

export default function HeroWithHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <section className="relative min-h-screen">
      {/* Background */}
      <div className="absolute inset-0 m-3 rounded-3xl bg-cover bg-center bg-no-repeat overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url('${herobg}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/10" />
      </div>

      {/* Header */}
      <header className="relative z-10 pt-6 sm:pt-10 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto bg-white rounded-full border border-gray-200 shadow-sm px-6 sm:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            <img src={logo} alt="Cloveo Logo" className="h-8 sm:h-10" />

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {[
                ["home", "Home"],
                ["tasks", "All Task"],
                ["tasks", "Categories"],
                ["how-it-works", "How it Works"],
                ["team", "Profit"],
              ].map(([to, label]) => (
                <ScrollLink
                  key={label}
                  to={to}
                  smooth
                  duration={500}
                  offset={-80}
                  spy
                  activeClass="text-blue-600"
                  className="cursor-pointer text-gray-700 hover:text-gray-900 font-medium"
                >
                  {label}
                </ScrollLink>
              ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-4">
              <Search className="w-5 h-5 text-gray-700 cursor-pointer" />
              <Link to="/signup">
                <button className="bg-blue-500 hover:bg-blue-600 text-white font-medium px-6 py-2.5 rounded-full">
                  Signup
                </button>
              </Link>
            </div>

            {/* Mobile Icon */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-full hover:bg-gray-100"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 max-w-7xl mx-auto px-2">
            <div className="bg-white rounded-3xl border shadow-lg p-6">
              <nav className="flex flex-col gap-4">
                {[
                  ["home", "Home"],
                  ["tasks", "All Task"],
                  ["tasks", "Categories"],
                  ["how-it-works", "How it Works"],
                  ["team", "Profit"],
                ].map(([to, label]) => (
                  <ScrollLink
                    key={label}
                    to={to}
                    smooth
                    duration={500}
                    offset={-80}
                    spy
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-gray-700 font-medium"
                  >
                    {label}
                  </ScrollLink>
                ))}

                <Link to="/signup">
                  <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 rounded-full mt-2">
                    Signup
                  </button>
                </Link>
              </nav>
            </div>
          </div>
        )}
      </header>

      {/* HERO CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 min-h-[calc(100vh-5rem)] flex items-end">
        <div className="w-full pb-12 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-end">
            {/* Left */}
            <div className="text-center lg:text-left">
              <p className="text-white/90 text-sm sm:text-lg font-medium mb-3">
                EARN MORE. WORK LESS.
              </p>

              <h1 className="text-white text-4xl sm:text-6xl lg:text-7xl font-bold leading-tight">
                Earn Real Money
                <br />
                Completing Simple
                <br />
                Online Tasks
              </h1>
            </div>

            {/* Right */}
            <div className="text-center lg:text-left">
              <p className="text-white/80 text-base sm:text-lg mb-6 max-w-xl mx-auto lg:mx-0">
                Join thousands of people earning by designing memes, posting on
                Reddit, or moderating tasks — all from one simple dashboard.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-8 py-4 rounded-full">
                  Start Earning Now
                </button>
                <button className="bg-white hover:bg-gray-50 text-gray-900 font-semibold px-8 py-4 rounded-full">
                  Learn How It Works
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

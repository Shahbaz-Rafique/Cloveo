import { Row, Col, Input, Button } from "antd";
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import FooterBG from "../../assets/footer.jpg";
import logo from "../../assets/logolight.png";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer
      className="relative text-white pt-10"
      style={{
        backgroundImage: `url(${FooterBG})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* DARK OVERLAY FOR READABILITY */}
      <div className="absolute inset-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Row gutter={[48, 48]} className="mb-12">
          
          {/* LOGO + DESCRIPTION */}
          <Col xs={24} sm={24} md={8}>
            <div className="mb-6">
              <img src={logo} alt="Cloveo Logo" className="h-8 sm:h-10 mb-4" />
              <p className="text-gray-300 text-base leading-relaxed mb-6">
                Join thousands of people earning by designing memes, posting on
                Reddit, or moderating tasks
              </p>
            </div>

            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded flex items-center justify-center cursor-pointer hover:bg-blue-500 transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </div>
              ))}
            </div>
          </Col>

          {/* QUICK LINKS */}
          <Col xs={24} sm={12} md={5}>
            <h4 className="font-semibold mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-3">
              {["Home", "All Task", "Categories", "How It Works", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-gray-300 hover:text-white transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </Col>

          {/* HELP */}
          <Col xs={24} sm={12} md={5}>
            <h4 className="font-semibold mb-6 text-lg">Help</h4>
            <ul className="space-y-3">
              {["Help Center", "Trust and Safety", "Privacy Settings"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-gray-300 hover:text-white transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </Col>

          {/* NEWSLETTER */}
          <Col xs={24} sm={24} md={6}>
            <h4 className="font-semibold mb-4 text-lg">
              Subscribe Our Newsletter
            </h4>
            <p className="text-gray-300 text-sm mb-4">
              Stay updated with the latest security tips and offers
            </p>

            <div className="flex items-center bg-white/10 border border-white/20 rounded-full px-2 py-1">
              <Input
                placeholder="Email Address..."
                bordered={false}
                className="flex-1 !bg-transparent !text-white placeholder:text-gray-300 !px-4"
              />
              <Button
                type="primary"
                className="!bg-blue-500 !border-blue-500 !rounded-full !px-6 !h-10 hover:!bg-blue-600"
              >
                Subscribe
              </Button>
            </div>
          </Col>
        </Row>

        {/* FOOTER BOTTOM */}
        <div className="border-t border-white/20 pt-6 mt-8">
          <Row justify="space-between" align="middle">
            <Col xs={24} md={12} className="text-center md:text-left mb-4 md:mb-0">
              <p className="text-gray-400 text-sm">
                © 2025 All rights reserved!
              </p>
            </Col>
            <Col xs={24} md={12}>
              <div className="flex gap-6 justify-center md:justify-end">
                <Link to="/privacy-policy" className="text-gray-300 hover:text-white text-sm">
                  Privacy Policy
                </Link>
                <Link to="terms-conditions" className="text-gray-300 hover:text-white text-sm">
                  Terms & Conditions
                </Link>
              </div>
            </Col>
          </Row>
        </div>
      </div>
    </footer>
  );
}

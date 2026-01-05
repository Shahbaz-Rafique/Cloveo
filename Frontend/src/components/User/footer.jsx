import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white rounded-3xl m-6 shadow-lg">
      <div className="max-w-7xl mx-auto px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-sm text-gray-400">
          © {new Date().getFullYear()} All rights reserved!
        </p>

        <div className="flex gap-8">
          <Link
            to="/privacy-policy"
            className="text-sm text-gray-300 hover:text-white transition"
          >
            Privacy Policy
          </Link>
          <Link
            to="/terms-conditions"
            className="text-sm text-gray-300 hover:text-white transition"
          >
            Terms & Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
}

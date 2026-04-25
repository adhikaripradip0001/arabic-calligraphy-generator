import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-gold-700/20 bg-noir-900/90 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 text-sm text-gray-300 sm:flex-row sm:items-center sm:justify-between">
        <p>Arabic Calligraphy Generator - Free online design tool.</p>
        <div className="flex flex-wrap gap-4">
          <Link to="/privacy-policy" className="hover:text-gold-300">
            Privacy Policy
          </Link>
          <Link to="/terms" className="hover:text-gold-300">
            Terms
          </Link>
          <Link to="/about" className="hover:text-gold-300">
            About
          </Link>
        </div>
      </div>
    </footer>
  );
}

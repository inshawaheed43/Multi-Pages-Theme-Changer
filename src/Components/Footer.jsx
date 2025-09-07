export default function Footer() {
  return (
    <footer className="bg-gray-200 dark:bg-gray-900 text-gray-700 dark:text-gray-300 py-6 mt-10">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        {/* Logo / Brand */}
        <h2 className="text-lg font-bold mb-4 md:mb-0 text-gray-900 dark:text-white">
          MyBusiness
        </h2>

        {/* Navigation */}
        <nav className="flex gap-6 mb-4 md:mb-0">
          <a href="/" className="hover:text-blue-600 dark:hover:text-blue-400">
            Home
          </a>
          <a
            href="/about"
            className="hover:text-blue-600 dark:hover:text-blue-400"
          >
            About
          </a>
          <a
            href="/services"
            className="hover:text-blue-600 dark:hover:text-blue-400"
          >
            Services
          </a>
          <a
            href="/contact"
            className="hover:text-blue-600 dark:hover:text-blue-400"
          >
            Contact
          </a>
        </nav>

        {/* Social Icons */}
        <div className="flex gap-4">
          <a
            href="#"
            aria-label="Facebook"
            className="hover:text-blue-600 dark:hover:text-blue-400"
          >
            🌐
          </a>
          <a
            href="#"
            aria-label="Twitter"
            className="hover:text-blue-600 dark:hover:text-blue-400"
          >
            🐦
          </a>
          <a
            href="#"
            aria-label="LinkedIn"
            className="hover:text-blue-600 dark:hover:text-blue-400"
          >
            💼
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
        © {new Date().getFullYear()} MyBusiness. All rights reserved.
      </div>
    </footer>
  );
}

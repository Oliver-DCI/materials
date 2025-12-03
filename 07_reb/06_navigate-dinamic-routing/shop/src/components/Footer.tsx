import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
// ## npm install react-icons  oder bun add react-icons
// ## https://react-icons.github.io/react-icons/
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/*############### Grid #########*/}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          <div>
            <h2 className="text-xl font-bold text-green-500">My Shop</h2>
            <p className="mt-2 text-sm text-gray-300">
              Berliner Straße 12
              <br />
              12043 Berlin, Deutschland
            </p>
            <p className="mt-2 text-sm text-gray-300">
              Email:{" "}
              <Link
                to="mailto:my-shop@gmt.de"
                className="text-yellow-400 hover:text-sky-400 transition-colors duration-200"
              >
                my-shop@gmt.de
              </Link>
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-green-500">Navigation</h2>
            <ul className="mt-2 space-y-2 text-sm">
              <li>
                <Link
                  to="/"
                  className="hover:text-sky-400 transition-colors duration-200"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-sky-400 transition-colors duration-200"
                >
                  Über uns
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-sky-400 transition-colors duration-200"
                >
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-green-500">Folge uns</h2>
            <div className="mt-3 flex space-x-6">
              <Link
                to="#"
                className="bg-blue-500 not-odd:hover:text-sky-400 transition-colors duration-200"
                aria-label="Facebook"
              >
                <FaFacebookF size={20} />
              </Link>
              <Link
                to="#"
                className="hover:text-sky-400 transition-colors duration-200"
                aria-label="Instagram"
              >
                <FaInstagram size={20} />
              </Link>
              <Link
                to="#"
                className="hover:text-sky-400 transition-colors duration-200"
                aria-label="Twitter"
              >
                <FaTwitter size={20} />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-4 text-center text-xs sm:text-sm text-gray-400">
          © {new Date().getFullYear()} My Shop. Alle Rechte vorbehalten.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import { Link } from "react-router-dom";
import { Fade } from "react-awesome-reveal";
import { FaWhatsapp } from "react-icons/fa"; // Import WhatsApp icon
import LogoImage from "../../utils/images/icons/logo.jpg";

const Footer = () => {
  return (
    <footer className="footer-bg bg-sky-700 p-10 pb-0 relative">
      <div className="border-b-2 border-white">
        <div className="flex justify-around flex-col lg:flex-row pb-5 md:px-16 lg:px-0">
          <div>
            <Fade direction="left">
              <img src={LogoImage} className="w-28 h-28 rounded-full mb-10" />
              <p className="text-white text-lg lg:w-96">
                Empowering a safer world through state-of-the-art security
                solutions and unwavering commitment to protecting lives and
                property.
              </p>
            </Fade>
          </div>
          <div className="flex flex-col md:flex-row justify-between sm:w-96 mt-10">
            <Fade direction="up">
              <div className="flex flex-col mb-6 md:mb-0">
                <header className="text-xl text-white font-bold mb-4">
                  Links
                </header>
                <Link
                  to="/"
                  className="link link-hover text-white hover:text-yellow-400 my-2"
                >
                  Home
                </Link>
                <Link
                  to="/aboutus"
                  className="link link-hover text-white hover:text-yellow-400 my-2"
                >
                  About Us
                </Link>
                <Link
                  to="/services"
                  className="link link-hover text-white hover:text-yellow-400 my-2"
                >
                  Security Services
                </Link>
                <Link
                  to="/career"
                  className="link link-hover text-white hover:text-yellow-400 my-2"
                >
                  Career
                </Link>
                <Link
                  to="/contactus"
                  className="link link-hover text-white hover:text-yellow-400 my-2"
                >
                  Contact Us
                </Link>
              </div>
            </Fade>
            <Fade direction="up">
              <div className="flex flex-col">
                <header className="text-xl text-white font-bold mb-4">
                  Company
                </header>
                <Link
                  to="/"
                  className="link link-hover text-white hover:text-yellow-400 my-2"
                >
                  Terms and Conditions
                </Link>
                <Link
                  to="/"
                  className="link link-hover text-white hover:text-yellow-400 my-2"
                >
                  Privacy Policy
                </Link>
                <Link
                  to="/aboutus"
                  className="link link-hover text-white hover:text-yellow-400 my-2"
                >
                  FAQs
                </Link>
              </div>
            </Fade>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/263772217197"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition duration-300 flex items-center justify-center z-50"
      >
        <FaWhatsapp size={30} />
      </a>

      <p className="text-center text-white text-xl py-5">
        Copyright ©2025 munirbro
      </p>
    </footer>
  );
};

export default Footer;

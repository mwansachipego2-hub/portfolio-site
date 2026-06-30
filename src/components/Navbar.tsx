import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 shadow-md">
      <div className="container mx-auto flex items-center justify-between">
        {/* Logo / Site Name */}
        <Link
          to="/"
          className="text-xl font-bold font-display text-primary hover:text-accent transition-colors"
        >
          Chipo’s Portfolio
        </Link>

        {/* Navigation Links */}
        <div className="flex space-x-6 font-body">
          <Link to="/" className="hover:text-accent transition-colors">
            Home
          </Link>
          <Link to="/products" className="hover:text-accent transition-colors">
            Projects
          </Link>
          <Link to="/contact" className="hover:text-accent transition-colors">
            Contact
          </Link>
        </div>

        {/* Social Icons */}
        <div className="flex space-x-4">
          <a
            href="https://github.com/mwansachipego2-hub"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
          >
            <FaGithub size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/chipego-mwansa"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
          >
            <FaLinkedin size={20} />
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

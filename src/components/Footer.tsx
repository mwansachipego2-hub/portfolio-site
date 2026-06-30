import { FaGithub, FaLinkedin, FaPhone } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6 mt-12">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
        <p className="text-sm font-body">
          © {new Date().getFullYear()} Chipo Mwansa • All Rights Reserved
        </p>

        <div className="flex space-x-6 mt-4 md:mt-0 font-body">
          <a href="tel:+260969628431" className="flex items-center hover:text-accent transition-colors">
            <FaPhone className="mr-2" /> +260 969 628 431
          </a>
          <a
            href="https://github.com/mwansachipego2-hub"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center hover:text-accent transition-colors"
          >
            <FaGithub className="mr-2" /> GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/chipego-mwansa"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center hover:text-accent transition-colors"
          >
            <FaLinkedin className="mr-2" /> LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

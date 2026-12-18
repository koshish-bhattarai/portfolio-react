import { navLinks, profile } from "../data";

function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-gray-300 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold text-white mb-3">Koshish</h3>
            <p className="text-sm leading-relaxed">
              Full stack MERN developer building responsive, practical web apps.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Quick links</h4>
            <ul className="space-y-2 text-sm">
              {navLinks
                .filter((link) => link.label !== "Contact")
                .map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="hover:text-white">
                      {link.label}
                    </a>
                  </li>
                ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Get in touch</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="hover:text-white"
                >
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <a href="#" className="hover:text-white">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

import { Link } from "react-router";
import { Leaf, Facebook, Instagram, Twitter, Linkedin, Youtube } from "lucide-react";

export function Footer() {
  const quickLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
  ];

  const resources = [
    { path: "/gallery", label: "Gallery" },
  ];

  const connect = [
    { path: "/sponsors", label: "Sponsors" },
  ];

  return (
    <footer className="bg-[#0B5D3B] text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-[#B7E778] p-2 rounded-full">
                <Leaf className="h-5 w-5 text-[#0B5D3B]" />
              </div>
              <span className="font-bold">Eco-Alchemy</span>
            </div>
            <p className="text-sm text-white/80 mb-4">
              A sustainability-driven plastic-to-art initiative by the Living Green Club in
              collaboration with the Yemisi Shyllon Museum of Art at Pan-Atlantic University.
            </p>
            <p className="text-xs italic text-[#B7E778]">
              "Small sustainable actions create transformational impact."
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-white/80 hover:text-[#B7E778] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-bold mb-4">Resources</h3>
            <ul className="space-y-2">
              {resources.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-white/80 hover:text-[#B7E778] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-bold mb-4">Connect</h3>
            <ul className="space-y-2 mb-4">
              {connect.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-white/80 hover:text-[#B7E778] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex gap-3">
              <a
                href="#"
                className="bg-white/10 p-2 rounded-full hover:bg-[#B7E778] hover:text-[#0B5D3B] transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="bg-white/10 p-2 rounded-full hover:bg-[#B7E778] hover:text-[#0B5D3B] transition-colors"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="bg-white/10 p-2 rounded-full hover:bg-[#B7E778] hover:text-[#0B5D3B] transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="bg-white/10 p-2 rounded-full hover:bg-[#B7E778] hover:text-[#0B5D3B] transition-colors"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/60">
            © {new Date().getFullYear()} Eco-Alchemy Project. All rights reserved.
          </p>
          <p className="text-sm text-white/60">
            Living Green Club × Yemisi Shyllon Museum of Art × Pan-Atlantic University
          </p>
        </div>
      </div>
    </footer>
  );
}

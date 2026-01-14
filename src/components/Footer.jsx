import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-green-900 text-green-100">
      <div className="max-w-7xl mx-auto px-6 py-16 grid gap-12 md:grid-cols-4">

        {/* Brand */}
        <div>
          <h3 className="text-2xl font-bold text-white">
            Dhakal Krishi Farm
          </h3>
          <p className="mt-4 text-green-200 text-sm leading-relaxed">
            Locally grown organic vegetables, fruits, seeds, and livestock —
            nurturing health, sustainability, and the future of Nepali farming.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold text-white">
            Quick Links
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href="#Home" className="hover:text-white transition">
                Home
              </a>
            </li>
            <li>
              <a href="#About" className="hover:text-white transition">
                About
              </a>
            </li>
            <li>
              <a href="#Products" className="hover:text-white transition">
                Products
              </a>
            </li>
            <li>
              <a href="#Contact" className="hover:text-white transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-semibold text-white">
            Contact
          </h4>
          <ul className="mt-4 space-y-3 text-sm">

            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-green-300 mt-0.5" />
              <span>
                Mechinagar-1, Jhapa, Nepal
              </span>
            </li>

            <li className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-green-300 mt-0.5" />
              <span>
                9847323550
              </span>
            </li>

            <li className="flex items-start gap-3">
              <MessageCircle className="w-5 h-5 text-green-300 mt-0.5" />
              <a
                href="https://wa.me/9779847323550"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
              >
                WhatsApp Chat
              </a>
            </li>

            <li className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-green-300 mt-0.5" />
              <span>
                dhakalkrishifarm1@gmail.com
              </span>
            </li>

          </ul>
        </div>

        {/* Trust / CTA */}
        <div>
          <h4 className="text-lg font-semibold text-white">
            Our Promise
          </h4>
          <p className="mt-4 text-sm text-green-200">
            100% local • Fresh harvest • Ethical farming • Community focused
          </p>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-green-800 py-6 text-center text-sm text-green-300">
        © {new Date().getFullYear()} Dhakal Krishi Farm. All rights reserved.
      </div>
    </footer>
  );
}
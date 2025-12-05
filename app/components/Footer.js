import { Heart, Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react'
import Link from 'next/link'

export default function Footer() {
  const quickLinks = [
    { name: "Search Profiles", href: "/search" },
    { name: "Premium Services", href: "/premium" },
    { name: "Success Stories", href: "/success-stories" },
    { name: "Wedding Planning", href: "/wedding-plans" },
    { name: "Horoscope Matching", href: "/horoscope" },
    { name: "Community", href: "/community" }
  ]

  const services = [
    { name: "Matchmaking", href: "/services/matchmaking" },
    { name: "Venue Booking", href: "/services/venue" },
    { name: "Priest Services", href: "/services/priest" },
    { name: "Catering", href: "/services/catering" },
    { name: "Photography", href: "/services/photography" },
    { name: "Decoration", href: "/services/decoration" }
  ]

  const socialLinks = [
    { icon: <Facebook size={20} />, href: "#", label: "Facebook" },
    { icon: <Twitter size={20} />, href: "#", label: "Twitter" },
    { icon: <Instagram size={20} />, href: "#", label: "Instagram" },
    { icon: <Youtube size={20} />, href: "#", label: "YouTube" }
  ]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Heart className="h-8 w-8 text-red-400" fill="#f87171" />
              <span className="text-2xl font-bold">
                Hindu<span className="text-yellow-400">Matrimony</span>
              </span>
            </div>
            <p className="text-gray-400 mb-6">
              Trusted by millions of Hindu families worldwide for authentic matchmaking and complete wedding solutions.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="bg-gray-800 hover:bg-gray-700 p-2 rounded-full transition"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-6">Our Services</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="text-gray-400 hover:text-white transition"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-6">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-red-400 mt-1" />
                <span className="text-gray-400">
                  123 Matrimony Street,<br />
                  Mumbai, Maharashtra 400001
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-red-400" />
                <a href="tel:+911234567890" className="text-gray-400 hover:text-white transition">
                  +91 123 456 7890
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-red-400" />
                <a href="mailto:info@hindumatrimony.com" className="text-gray-400 hover:text-white transition">
                  info@hindumatrimony.com
                </a>
              </div>
            </div>

            {/* Newsletter */}
            <div className="mt-8">
              <h4 className="font-bold mb-3">Subscribe to Newsletter</h4>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="bg-gray-800 text-white px-4 py-2 rounded-l-lg w-full focus:outline-none"
                />
                <button className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-r-lg transition">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-8"></div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Hindu Matrimony. All rights reserved.
          </div>
          <div className="flex flex-wrap gap-6 text-sm">
            <Link href="/privacy" className="text-gray-400 hover:text-white transition">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-gray-400 hover:text-white transition">
              Terms of Service
            </Link>
            <Link href="/cookies" className="text-gray-400 hover:text-white transition">
              Cookie Policy
            </Link>
            <Link href="/sitemap" className="text-gray-400 hover:text-white transition">
              Sitemap
            </Link>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-6 mt-8 pt-8 border-t border-gray-800">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-400">🔒</div>
            <div className="text-sm text-gray-400">SSL Secured</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-400">✓</div>
            <div className="text-sm text-gray-400">Verified</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-400">⭐</div>
            <div className="text-sm text-gray-400">Trusted</div>
          </div>
        </div>
      </div>
    </footer>
  )
}
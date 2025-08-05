import Link from "next/link"
import { Instagram, Facebook, Twitter, Youtube } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Footer() {
  const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/chi-siamo", label: "Chi Siamo" },
    { href: "/corsi", label: "Corsi" },
    { href: "/istruttori", label: "Istruttori" },
  ]

  const services = [
    { href: "/corsi/hatha", label: "Hatha Yoga" },
    { href: "/corsi/vinyasa", label: "Vinyasa Flow" },
    { href: "/corsi/yin", label: "Yin Yoga" },
    { href: "/corsi/power", label: "Power Yoga" },
  ]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">🧘</span>
              </div>
              <span className="text-2xl font-bold">Yogist</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Il tuo centro yoga di fiducia a Milano. Trasforma il tuo corpo e la tua mente con le nostre pratiche
              autentiche e i nostri maestri esperti.
            </p>
            <div className="flex space-x-3">
              <Button size="icon" variant="ghost" className="text-gray-400 hover:text-white hover:bg-purple-600">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button size="icon" variant="ghost" className="text-gray-400 hover:text-white hover:bg-purple-600">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button size="icon" variant="ghost" className="text-gray-400 hover:text-white hover:bg-purple-600">
                <Twitter className="h-5 w-5" />
              </Button>
              <Button size="icon" variant="ghost" className="text-gray-400 hover:text-white hover:bg-purple-600">
                <Youtube className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Link Rapidi</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">I Nostri Corsi</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.href}>
                  <Link href={service.href} className="text-gray-400 hover:text-white transition-colors">
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contatti</h3>
            <div className="space-y-2 text-gray-400">
              <p>Via Roma 123</p>
              <p>20121 Milano, Italia</p>
              <p>Tel: +39 02 1234 5678</p>
              <p>Email: info@yogist.it</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">© 2024 Yogist. Tutti i diritti riservati.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link href="/termini" className="text-gray-400 hover:text-white text-sm transition-colors">
              Termini di Servizio
            </Link>
            <Link href="/cookie" className="text-gray-400 hover:text-white text-sm transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

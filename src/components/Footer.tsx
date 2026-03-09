import Link from "next/link"
import Image from "next/image"
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="relative h-10 w-10 overflow-hidden rounded-full bg-white p-1 border-2 border-white/20 transition-colors group-hover:border-secondary">
                <Image 
                  src="/logo1.jpeg" 
                  alt="Coastal Timber Logo" 
                  fill 
                  className="object-contain rounded-full"
                />
              </div>
              <span className="font-headline font-bold text-lg tracking-tight">Coastal Timber</span>
            </Link>
            <p className="text-sm text-primary-foreground/70 leading-relaxed">
              Premium timber supplier in Mombasa, Kenya. We provide quality construction wood, planks, and beams for all your building needs.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="hover:text-secondary transition-colors"><Facebook className="h-5 w-5" /></Link>
              <Link href="#" className="hover:text-secondary transition-colors"><Instagram className="h-5 w-5" /></Link>
              <Link href="#" className="hover:text-secondary transition-colors"><Twitter className="h-5 w-5" /></Link>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-base">Quick Links</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li><Link href="/" className="hover:text-secondary transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-secondary transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-secondary transition-colors">Our Services</Link></li>
              <li><Link href="/gallery" className="hover:text-secondary transition-colors">Gallery</Link></li>
              <li><Link href="/location" className="hover:text-secondary transition-colors">Location</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-base">Services</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li>Construction Timber</li>
              <li>Wood Planks & Beams</li>
              <li>Custom Timber Cutting</li>
              <li>Bulk Supply</li>
              <li>Delivery within Mombasa</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-base">Contact Us</h3>
            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 shrink-0 text-secondary" />
                <span>Mikindani Road, Mombasa, Kenya</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 shrink-0 text-secondary" />
                <span>+254 700 000 000</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-5 w-5 shrink-0 text-secondary" />
                <span>info@coastaltimber.co.ke</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-primary-foreground/10 text-center text-xs text-primary-foreground/50">
          <p>© {new Date().getFullYear()} Coastal Timber Supply. All rights reserved. Designed with precision in Mombasa.</p>
        </div>
      </div>
    </footer>
  )
}

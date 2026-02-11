'use client'

import { Facebook, Linkedin, Twitter, Instagram } from 'lucide-react'

export function FooterMinimal() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-foreground/5 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-white font-bold text-lg">
                +
              </div>
              <span className="font-semibold text-foreground">Shankat Health</span>
            </div>
            <p className="text-foreground/60 text-sm leading-relaxed">
              Your trusted healthcare partner in Kathmandu providing quality medicines and professional pharmacy services.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="text-foreground/60 hover:text-primary text-sm transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#contact" className="text-foreground/60 hover:text-primary text-sm transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="text-foreground/60 hover:text-primary text-sm transition-colors">
                  About Us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-foreground/60 hover:text-primary text-sm transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-foreground/60 hover:text-primary text-sm transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-foreground/60 hover:text-primary text-sm transition-colors">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-lg border border-border text-foreground/60 hover:text-primary hover:border-primary/50 flex items-center justify-center transition-colors"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg border border-border text-foreground/60 hover:text-primary hover:border-primary/50 flex items-center justify-center transition-colors"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg border border-border text-foreground/60 hover:text-primary hover:border-primary/50 flex items-center justify-center transition-colors"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg border border-border text-foreground/60 hover:text-primary hover:border-primary/50 flex items-center justify-center transition-colors"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-foreground/60 text-sm">
            © {currentYear} Shankat Pharmacy. All rights reserved.
          </p>
          <p className="text-foreground/60 text-sm">
            Crafted with care for your health
          </p>
        </div>
      </div>
    </footer>
  )
}

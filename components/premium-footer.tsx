'use client'

import { Facebook, Twitter, Linkedin, Instagram, Heart } from 'lucide-react'

export function PremiumFooter() {
  const currentYear = new Date().getFullYear()

  const footerLinks = [
    {
      title: 'Company',
      links: ['About Us', 'Services', 'Careers', 'Blog'],
    },
    {
      title: 'Products',
      links: ['Medicines', 'Surgical Items', 'Cosmetics', 'Supplements'],
    },
    {
      title: 'Support',
      links: ['Help Center', 'Contact', 'FAQ', 'Privacy'],
    },
  ]

  const socialLinks = [
    { icon: Facebook, href: '#' },
    { icon: Twitter, href: '#' },
    { icon: Linkedin, href: '#' },
    { icon: Instagram, href: '#' },
  ]

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12 animate-fade-in">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Shankat Pharmacy
            </h3>
            <p className="text-foreground/60 text-sm">
              Your trusted healthcare partner in Kathmandu. Quality medicines and wellness
              products.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, idx) => {
                const Icon = social.icon
                return (
                  <a
                    key={idx}
                    href={social.href}
                    className="w-10 h-10 rounded-lg bg-primary/10 hover:bg-primary text-primary hover:text-white flex items-center justify-center transition-all hover:scale-110 hover:rotate-12 duration-300"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((section, idx) => (
            <div key={idx} className="space-y-4">
              <h4 className="font-bold text-foreground">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIdx) => (
                  <li key={linkIdx}>
                    <a
                      href="#"
                      className="text-foreground/60 hover:text-primary transition-colors text-sm hover:translate-x-1 duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 animate-fade-in">
          <p className="text-foreground/60 text-sm flex items-center gap-2">
            Made with <Heart className="w-4 h-4 text-primary animate-pulse" /> by Shankat Pharmacy © {currentYear}
          </p>
          <div className="flex gap-6 text-sm">
            <a
              href="#"
              className="text-foreground/60 hover:text-primary transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-foreground/60 hover:text-primary transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

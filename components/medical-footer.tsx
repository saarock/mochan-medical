'use client'

import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Facebook, Twitter, Linkedin, Instagram, Heart } from 'lucide-react'
import { motion } from 'framer-motion'

export function MedicalFooter() {
  const currentYear = new Date().getFullYear()

  const links = {
    company: [
      { label: 'About Us', href: '#' },
      { label: 'Services', href: '#services' },
      { label: 'Works', href: '#works' },
      { label: 'Careers', href: '#' },
    ],
    products: [
      { label: 'Medicines', href: '#products' },
      { label: 'Surgical Items', href: '#products' },
      { label: 'Cosmetics', href: '#products' },
      { label: 'Supplements', href: '#products' },
    ],
    support: [
      { label: 'Help Center', href: '#' },
      { label: 'Contact', href: '#contact' },
      { label: 'FAQ', href: '#' },
      { label: 'Privacy Policy', href: '#' },
    ],
  }

  const socials = [
    { icon: Facebook, label: 'Facebook', href: '#' },
    { icon: Twitter, label: 'Twitter', href: '#' },
    { icon: Linkedin, label: 'LinkedIn', href: '#' },
    { icon: Instagram, label: 'Instagram', href: '#' },
  ]

  return (
    <footer className="bg-black border-t border-white/5 relative overflow-hidden">
      {/* Decorative Gradient Overlay */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand & Mission */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-black text-white tracking-tighter uppercase">
                SHANKAT <span className="text-primary italic">MOCHAN.</span>
              </h3>
              <p className="text-lg text-white/40 leading-relaxed max-w-xs font-medium">
                Kathmandu's premier pharmaceutical destination since 2008. Dedicated to medical excellence and community wellness.
              </p>
            </div>
            <div className="flex gap-4">
              {socials.map((social) => {
                const Icon = social.icon
                return (
                  <motion.div
                    key={social.label}
                    whileHover={{ y: -5 }}
                  >
                    <Button
                      variant="ghost"
                      size="icon"
                      asChild
                      className="w-12 h-12 rounded-xl bg-white/5 hover:bg-primary/20 hover:text-primary transition-colors border border-white/5"
                    >
                      <a href={social.href} aria-label={social.label}>
                        <Icon className="w-5 h-5" />
                      </a>
                    </Button>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* Links Grid */}
          {Object.entries(links).map(([key, items]) => (
            <div key={key} className="space-y-8">
              <h4 className="text-xs font-black tracking-[0.2em] text-white/20 uppercase">
                {key}
              </h4>
              <ul className="space-y-4">
                {items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-lg font-bold text-white/60 hover:text-primary transition-colors duration-300 flex items-center group"
                    >
                      <span className="w-0 group-hover:w-4 h-[2px] bg-primary mr-0 group-hover:mr-3 transition-all duration-300" />
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Separator */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent mb-12" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 text-white/30 text-sm font-bold tracking-wider">
            <span>MADE WITH</span>
            <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
            <span>© {currentYear} SHANKAT PHARMACY</span>
          </div>

          <div className="flex gap-8 text-sm font-black tracking-widest text-white/20 uppercase">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
            <a href="#" className="hover:text-primary transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

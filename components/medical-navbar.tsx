'use client'

import { useState, useEffect } from 'react'
import { Moon, Sun, Phone, Menu, X } from 'lucide-react'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

export function MedicalNavbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { label: 'Services', href: '#services' },
    { label: 'Products', href: '#products' },
    { label: 'Works', href: '#works' },
    { label: 'Contact', href: '#contact' },
  ]

  if (!mounted) return null

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300 px-4 py-4 md:px-8",
        scrolled ? "py-2" : "py-4"
      )}
    >
      <div className={cn(
        "max-w-7xl mx-auto rounded-full border transition-all duration-300",
        scrolled
          ? "bg-background/60 dark:bg-black/60 backdrop-blur-xl border-border dark:border-white/10 shadow-2xl px-6 py-2"
          : "bg-transparent border-transparent px-2 py-2"
      )}>
        <div className="flex justify-between items-center h-12">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex-shrink-0"
          >
            <a href="/" className="text-xl font-black tracking-tighter uppercase flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-black font-bold">S</span>
              </div>
              <span className="hidden sm:inline-block bg-gradient-to-r from-foreground to-foreground/60 bg-clip-text text-transparent">
                Shankat <span className="text-primary italic">Mochan</span>
              </span>
            </a>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                whileHover={{ backgroundColor: 'rgba(var(--primary),0.05)' }}
                className="px-4 py-2 rounded-full text-sm font-bold tracking-tight text-foreground/70 hover:text-primary transition-colors relative group"
              >
                {item.label}
                <motion.div
                  className="absolute bottom-1 left-4 right-4 h-0.5 bg-primary origin-left scale-x-0 group-hover:scale-x-100 transition-transform"
                />
              </motion.a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="rounded-full hover:bg-foreground/10"
            >
              <AnimatePresence mode="wait">
                {theme === 'dark' ? (
                  <motion.div
                    key="sun"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                  >
                    <Sun className="w-5 h-5 text-yellow-500" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="moon"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                  >
                    <Moon className="w-5 h-5 text-slate-600" />
                  </motion.div>
                )}
              </AnimatePresence>
            </Button>

            <a href="https://wa.me/9779816346764?text=Hello, I would like to book a consultation." target="_blank" rel="noopener noreferrer" className="hidden lg:block">
              <Button size="sm" className="rounded-full font-black px-6 shadow-[0_0_20px_rgba(var(--primary),0.3)] hover:shadow-[0_0_30px_rgba(var(--primary),0.5)] transition-shadow">
                BOOK CONSULT
              </Button>
            </a>

            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full sm:w-[400px] bg-background/95 dark:bg-black/95 backdrop-blur-2xl border-border dark:border-white/10">
                <div className="flex flex-col gap-8 mt-16 px-4">
                  <div className="text-4xl font-black tracking-tighter uppercase text-muted-foreground/20 italic">Menu</div>
                  <div className="flex flex-col gap-4">
                    {navItems.map((item, idx) => (
                      <motion.a
                        key={item.label}
                        href={item.href}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: idx * 0.1 }}
                        onClick={() => setIsOpen(false)}
                        className="text-3xl font-black text-foreground hover:text-primary transition-colors"
                      >
                        {item.label}
                      </motion.a>
                    ))}
                  </div>
                  <a href="https://wa.me/9779816346764?text=Hello, I would like to book a consultation." target="_blank" rel="noopener noreferrer" className="w-full mt-8">
                    <Button className="w-full h-16 rounded-2xl text-lg font-black tracking-tight">
                      <Phone className="w-5 h-5 mr-3" />
                      WHATSAPP US
                    </Button>
                  </a>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </motion.nav>
  )
}

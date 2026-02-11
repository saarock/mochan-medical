'use client'

import { useState } from 'react'
import { Menu, X, Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'

export function MinimalNavbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { theme, setTheme } = useTheme()

  return (
    <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-white font-bold text-lg">
            +
          </div>
          <span className="font-semibold text-foreground hidden sm:inline">Shankat Health</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a href="#services" className="text-foreground/70 hover:text-foreground transition-colors text-sm">
            Services
          </a>
          <a href="#contact" className="text-foreground/70 hover:text-foreground transition-colors text-sm">
            Contact
          </a>
          <a href="#about" className="text-foreground/70 hover:text-foreground transition-colors text-sm">
            About
          </a>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="px-6 py-4 space-y-3">
            <a href="#services" className="block text-foreground/70 hover:text-foreground transition-colors text-sm">
              Services
            </a>
            <a href="#contact" className="block text-foreground/70 hover:text-foreground transition-colors text-sm">
              Contact
            </a>
            <a href="#about" className="block text-foreground/70 hover:text-foreground transition-colors text-sm">
              About
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}

'use client'

import { ArrowRight } from 'lucide-react'

export function HeroMinimal() {
  return (
    <section className="min-h-screen pt-32 pb-20 flex items-center justify-center bg-background">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center space-y-8">
          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold text-foreground leading-tight">
            Healthcare Made <span className="text-primary">Simple</span>
          </h1>

          <p className="text-lg sm:text-xl text-foreground/60 max-w-2xl mx-auto leading-relaxed">
            Quality medicines, expert consultation, and trusted healthcare solutions delivered to your doorstep in Kathmandu
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <a
              href="#contact"
              className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-colors inline-flex items-center justify-center gap-2 group"
            >
              Get Started
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#services"
              className="px-8 py-3 border border-foreground/20 text-foreground rounded-full font-medium hover:border-foreground/40 transition-colors"
            >
              Learn More
            </a>
          </div>

          <div className="pt-8 flex items-center justify-center gap-8">
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">2000+</p>
              <p className="text-sm text-foreground/60">Products</p>
            </div>
            <div className="w-px h-12 bg-border" />
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">10K+</p>
              <p className="text-sm text-foreground/60">Customers</p>
            </div>
            <div className="w-px h-12 bg-border" />
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">15+</p>
              <p className="text-sm text-foreground/60">Years</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

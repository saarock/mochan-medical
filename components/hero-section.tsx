'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight, Pill } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="min-h-screen pt-24 pb-12 bg-gradient-to-br from-background via-background to-primary/5 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-rotate-slow" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-rotate-slow-reverse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-6 animate-slide-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 animate-fade-in">
            <Pill className="w-4 h-4" />
            <span className="text-sm font-semibold">Your Health, Our Priority</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-balance animate-fade-in">
            Premium{' '}
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Healthcare
            </span>{' '}
            Solutions
          </h1>

          <p className="text-xl text-foreground/60 max-w-2xl mx-auto animate-fade-in">
            Experience top-quality medicines, surgical supplies, and wellness products at Shankat Mochan
            Pharmacy. Your trusted healthcare partner in Kathmandu.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
            <Button
              size="lg"
              className="bg-gradient-to-r from-primary to-accent text-white border-0 text-base hover:scale-105 transition-transform duration-200"
            >
              <a href="#contact" className="flex items-center gap-2">
                Get Started
                <ArrowRight className="w-5 h-5" />
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-base border-foreground/20 hover:bg-foreground/5 bg-transparent hover:scale-105 transition-transform duration-200"
            >
              Learn More
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-4 max-w-md mx-auto animate-fade-in">
            {[
              { label: 'Products', value: '2000+' },
              { label: 'Customers', value: '10K+' },
              { label: 'Rating', value: '4.9★' },
            ].map((stat, idx) => (
              <div
                key={stat.label}
                className="p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors hover:scale-105 duration-200"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <p className="text-2xl font-bold text-primary">{stat.value}</p>
                <p className="text-sm text-foreground/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

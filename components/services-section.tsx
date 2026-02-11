'use client'

import { Pill, Stethoscope, Sparkles, ShoppingCart } from 'lucide-react'

export function ServicesSection() {
  const services = [
    {
      icon: Pill,
      title: 'Quality Medicines',
      description: 'Authentic and verified medicines from trusted manufacturers',
    },
    {
      icon: Stethoscope,
      title: 'Health Consultation',
      description: 'Expert advice from experienced pharmacists and healthcare professionals',
    },
    {
      icon: Sparkles,
      title: 'Derma & Cosmetics',
      description: 'Premium skincare and cosmetic products for your wellness',
    },
    {
      icon: ShoppingCart,
      title: 'Quick Delivery',
      description: 'Fast and reliable delivery to your doorstep in Kathmandu',
    },
  ]

  return (
    <section id="services" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why Choose <span className="text-primary">Us</span>
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            We provide comprehensive healthcare solutions with exceptional service quality
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <div
                key={idx}
                className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 cursor-pointer hover:-translate-y-2 hover:scale-105"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4 group-hover:shadow-lg transition-all group-hover:scale-110 group-hover:rotate-12 duration-300">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-foreground/60">{service.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

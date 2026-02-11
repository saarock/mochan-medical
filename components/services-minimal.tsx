'use client'

import { Pill, Stethoscope, Sparkles, Zap } from 'lucide-react'

export function ServicesMinimal() {
  const services = [
    {
      icon: Pill,
      title: 'Quality Medicines',
      description: 'Authentic and verified medicines from trusted manufacturers',
    },
    {
      icon: Stethoscope,
      title: 'Expert Consultation',
      description: 'Professional pharmacists ready to assist with health guidance',
    },
    {
      icon: Sparkles,
      title: 'Derma & Cosmetics',
      description: 'Premium skincare and cosmetic products for your wellness',
    },
    {
      icon: Zap,
      title: 'Fast Delivery',
      description: 'Quick order processing and reliable delivery in Kathmandu',
    },
  ]

  return (
    <section id="services" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-5xl sm:text-6xl font-bold text-foreground mb-4">
            Why Choose <span className="text-primary">Us</span>
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl">
            We provide comprehensive healthcare solutions with exceptional service quality
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <div
                key={idx}
                className="group p-8 rounded-lg border border-border hover:border-primary/50 hover:bg-muted/50 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{service.title}</h3>
                <p className="text-foreground/60 text-sm leading-relaxed">{service.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

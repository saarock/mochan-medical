'use client'

import { CheckCircle, Users, Zap, Shield } from 'lucide-react'

export function AboutSection() {
  const features = [
    {
      icon: CheckCircle,
      title: 'Quality Assured',
      description: 'Every product is verified and tested for quality',
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Experienced pharmacists and healthcare professionals',
    },
    {
      icon: Zap,
      title: 'Fast Service',
      description: 'Quick order processing and delivery',
    },
    {
      icon: Shield,
      title: 'Secure & Safe',
      description: 'Your health and privacy is our priority',
    },
  ]

  return (
    <section id="about" className="py-20 bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-rotate-slow" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-rotate-slow-reverse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-primary">Shankat Pharmacy</span>
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Since 2008, we have been committed to providing quality healthcare solutions and
            authentic medicines to the people of Kathmandu.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <div
                key={idx}
                className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all hover:-translate-y-2 hover:scale-105 duration-300"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4 hover:scale-110 hover:rotate-12 transition-transform duration-300">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-foreground/60 text-sm">{feature.description}</p>
              </div>
            )
          })}
        </div>

        <div className="p-8 rounded-2xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 animate-fade-in hover:scale-105 transition-transform duration-300">
          <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
          <p className="text-foreground/70 leading-relaxed">
            To be the most trusted pharmacy in Kathmandu by providing high-quality medicines,
            expert consultation, and exceptional customer service. We believe in empowering our
            customers to make informed health decisions through reliable products and expert
            guidance.
          </p>
        </div>
      </div>
    </section>
  )
}

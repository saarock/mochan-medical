'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Pill, Stethoscope, Sparkles, Truck, ShieldCheck, HeartPulse, Microscope, Droplets, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'

export function MedicalServices() {
  const services = [
    {
      icon: Pill,
      title: 'Quality Medicines',
      description: 'Authentic, verified medicines from trusted manufacturers with proper certifications.',
      color: 'text-primary',
    },
    {
      icon: HeartPulse,
      title: 'Expert Consultation',
      description: 'Professional pharmacists available for health advice and medication guidance.',
      color: 'text-blue-500',
    },
    {
      icon: Droplets,
      title: 'Wellness Products',
      description: 'Premium skincare, supplements, and cosmetic products for holistic health.',
      color: 'text-accent',
    },
    {
      icon: ShieldCheck,
      title: 'Fast & Secure Delivery',
      description: 'Same-day delivery available in Kathmandu with safe packaging.',
      color: 'text-secondary',
    },
  ]

  return (
    <section id="services" className="py-32 bg-background relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px] -mr-96 -mt-96" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-24 space-y-8">
          <Badge variant="outline" className="px-6 py-2 border-primary/20 bg-primary/5 text-primary rounded-full backdrop-blur-xl">
            OUR EXPERTISE
          </Badge>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-6xl md:text-8xl font-black tracking-tighter text-foreground leading-none"
          >
            PRECISION <span className="text-primary italic">HEALTHCARE.</span>
          </motion.h2>
          <p className="text-foreground/50 text-xl md:text-2xl max-w-3xl mx-auto font-medium leading-relaxed">
            We deliver comprehensive pharmaceutical solutions with state-of-the-art medical excellence and personalized care.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {services.map((service, idx) => {
            const Icon = service.icon
            // Mapping images for better visual appeal
            const serviceImages = [
              "https://images.unsplash.com/photo-1587854692152-cbe660dbbb88?q=80&w=2069&auto=format&fit=crop", // Medicines
              "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=2070&auto=format&fit=crop", // Lab
              "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070&auto=format&fit=crop", // Consult
              "https://images.unsplash.com/photo-1583947215259-38e31be8751f?q=80&w=2070&auto=format&fit=crop", // Home Delivery
            ]

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card
                  className="group relative h-[500px] border-border dark:border-white/5 bg-card dark:bg-zinc-900/40 hover:bg-muted dark:hover:bg-zinc-800/60 transition-all duration-700 rounded-[3rem] overflow-hidden shadow-2xl hover:shadow-primary/10 flex flex-col justify-end"
                >
                  {/* Card Background Image with Overlay */}
                  <div className="absolute inset-0 z-0">
                    <img
                      src={serviceImages[idx]}
                      alt={service.title}
                      className="w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-opacity duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
                  </div>

                  <CardHeader className="p-10 space-y-6 relative z-10">
                    <div className={`w-20 h-20 rounded-[1.5rem] bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all duration-500 transform group-hover:-translate-y-2`}>
                      <Icon className={`w-10 h-10 ${service.color} group-hover:scale-110 transition-transform duration-500`} />
                    </div>
                    <div>
                      <CardTitle className="text-3xl font-black tracking-tight text-foreground mb-4">{service.title}</CardTitle>
                      <CardDescription className="text-foreground/50 dark:text-white/40 text-lg leading-relaxed group-hover:text-foreground dark:group-hover:text-white transition-colors duration-500">
                        {service.description}
                      </CardDescription>
                    </div>
                  </CardHeader>

                  <CardContent className="px-10 pb-10 relative z-10">
                    <motion.a
                      href="#contact"
                      className="inline-flex items-center gap-2 text-primary font-black tracking-widest text-sm uppercase group/btn"
                    >
                      Explore Service
                      <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-2 transition-transform" />
                    </motion.a>
                  </CardContent>

                  {/* Subtle Accent Glow */}
                  <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700" />
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

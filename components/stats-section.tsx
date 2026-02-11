'use client'

import { Users, Heart, Award, Zap } from 'lucide-react'

export function StatsSection() {
  const stats = [
    { icon: Users, label: 'Happy Customers', value: '10,000+' },
    { icon: Heart, label: 'Products Available', value: '2,000+' },
    { icon: Award, label: 'Years of Service', value: '15+' },
    { icon: Zap, label: 'Same Day Delivery', value: '24/7' },
  ]

  return (
    <section className="py-20 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            By The <span className="text-primary">Numbers</span>
          </h2>
          <p className="text-lg text-foreground/60">Trusted by thousands in Kathmandu</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon
            return (
              <div
                key={idx}
                className="text-center p-6 rounded-2xl bg-background border border-border hover:border-primary/50 transition-all hover:scale-105 duration-300 hover:shadow-lg"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 hover:scale-110 hover:rotate-12">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <p className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </p>
                <p className="text-foreground/60">{stat.label}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

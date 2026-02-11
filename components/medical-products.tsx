'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'

export function MedicalProducts() {
  const categories = [
    { name: 'Medicines', emoji: '💊', count: '500+' },
    { name: 'Surgical', emoji: '🏥', count: '200+' },
    { name: 'Vitamins', emoji: '🌿', count: '150+' },
    { name: 'Cosmetics', emoji: '💄', count: '300+' },
    { name: 'First Aid', emoji: '🩹', count: '100+' },
    { name: 'Supplements', emoji: '⚕️', count: '250+' },
  ]

  return (
    <section id="products" className="py-32 bg-background border-y border-border/50 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px] -ml-96 -mb-96" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-24 space-y-8">
          <Badge variant="outline" className="px-6 py-2 border-primary/20 bg-primary/5 text-primary rounded-full backdrop-blur-xl">
            PREMIUM INVENTORY
          </Badge>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-6xl md:text-8xl font-black tracking-tighter text-foreground leading-[0.9]"
          >
            OUR <span className="text-primary italic">STOCKS.</span>
          </motion.h2>
          <p className="text-foreground/50 text-xl md:text-2xl max-w-3xl mx-auto font-medium leading-relaxed">
            Curated selection of world-class pharmaceutical products, from life-saving medicines to advanced neuro-supplements.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {categories.map((category, idx) => {
            const categoryImages = [
              "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=2030&auto=format&fit=crop", // Medicines
              "https://images.unsplash.com/photo-1579154235602-3c3fd07bc76f?q=80&w=2070&auto=format&fit=crop", // Surgical
              "https://images.unsplash.com/photo-1550573105-1a89c3ca2707?q=80&w=2070&auto=format&fit=crop", // Vitamins
              "https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?q=80&w=2080&auto=format&fit=crop", // Cosmetics
              "https://images.unsplash.com/photo-1585435557343-3b092031a831?q=80&w=2070&auto=format&fit=crop", // First Aid
              "https://images.unsplash.com/photo-1471864190281-ad5fe9ac5722?q=80&w=2070&auto=format&fit=crop", // Supplements
            ]

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <Card
                  className="group relative h-[450px] border-border dark:border-white/5 bg-card dark:bg-zinc-900/40 hover:bg-muted dark:hover:bg-zinc-800/60 transition-all duration-700 cursor-pointer rounded-[3rem] overflow-hidden shadow-2xl hover:shadow-primary/10 flex flex-col justify-end"
                >
                  <div className="absolute inset-0 z-0">
                    <img
                      src={categoryImages[idx]}
                      alt={category.name}
                      className="w-full h-full object-cover opacity-30 group-hover:opacity-60 transition-all duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                  </div>

                  <CardContent className="p-10 relative z-10">
                    <div className="flex items-center justify-between items-end gap-4">
                      <div>
                        <h3 className="text-4xl font-black tracking-tighter text-foreground mb-4 uppercase group-hover:text-primary transition-colors">{category.name}</h3>
                        <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-bold">
                          {category.count} ITEMS
                        </Badge>
                      </div>
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 10 }}
                        className="w-16 h-16 rounded-[1.2rem] bg-white dark:bg-black flex items-center justify-center shadow-2xl border border-border/50"
                      >
                        <span className="text-3xl">{category.emoji}</span>
                      </motion.div>
                    </div>
                  </CardContent>

                  {/* Subtle Border Glow */}
                  <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/20 transition-all duration-700 rounded-[3rem]" />
                </Card>
              </motion.div>
            )
          })}
        </div>

        <div className="mt-24 text-center">
          <Button size="lg" asChild className="h-16 px-12 rounded-2xl text-lg font-black bg-foreground text-background hover:bg-foreground/90 transition-all">
            <a href="#contact">VIEW FULL INVENTORY</a>
          </Button>
        </div>
      </div>
    </section>
  )
}

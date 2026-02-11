'use client'

import { Badge } from '@/components/ui/badge'

export function ProductsSection() {
  const products = [
    { name: 'Medicines', emoji: '💊', count: '500+' },
    { name: 'Surgical Items', emoji: '🏥', count: '200+' },
    { name: 'Vitamins', emoji: '🌿', count: '150+' },
    { name: 'Cosmetics', emoji: '💄', count: '300+' },
    { name: 'First Aid', emoji: '🩹', count: '100+' },
    { name: 'Supplements', emoji: '⚕️', count: '250+' },
  ]

  return (
    <section id="products" className="py-20 bg-card/50 border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-primary">Products</span>
          </h2>
          <p className="text-lg text-foreground/60">
            Wide range of quality healthcare products and medicines
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {products.map((product, idx) => (
            <div
              key={idx}
              className="group p-6 rounded-2xl bg-background border border-border hover:border-primary/50 transition-all duration-300 text-center cursor-pointer hover:scale-105 hover:-translate-y-1"
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              <div className="text-5xl mb-3 group-hover:animate-float">
                {product.emoji}
              </div>
              <h3 className="font-semibold text-foreground mb-2">{product.name}</h3>
              <Badge variant="secondary" className="bg-primary/10 text-primary border-0">
                {product.count}
              </Badge>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

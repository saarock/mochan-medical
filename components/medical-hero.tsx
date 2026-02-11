'use client'

import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, CheckCircle, Activity, ShieldCheck, Zap } from 'lucide-react'
import { motion } from 'framer-motion'

export function MedicalHero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  }

  return (
    <section className="relative min-h-[100svh] flex items-center justify-center pt-24 overflow-hidden bg-background">
      {/* Absolute Background Image and Overlays */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* The Base Image */}
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.2 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop"
            alt="Medical Research"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Mesh Gradient and Glows */}
        <div className="absolute inset-0 mesh-gradient opacity-60" />
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-[800px] h-[800px] bg-secondary/10 rounded-full blur-[150px] animate-pulse" />

        {/* Gradient Mask for Content Readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center"
      >
        <motion.div variants={itemVariants} className="flex justify-center mb-10">
          <Badge variant="outline" className="px-6 py-2 border-primary/20 bg-primary/5 text-primary rounded-full backdrop-blur-xl border-spacing-1 shadow-[0_0_20px_rgba(var(--primary),0.1)]">
            <ShieldCheck className="w-4 h-4 mr-2" />
            ISO 9001:2015 CERTIFIED PHARMACY
          </Badge>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-7xl md:text-9xl lg:text-[10rem] font-black tracking-tighter mb-10 leading-[0.85] text-foreground drop-shadow-sm"
        >
          HEALTHCARE <br />
          <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent italic px-2">
            REDEFINED.
          </span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl text-foreground/60 max-w-3xl mx-auto mb-16 font-medium leading-relaxed tracking-tight"
        >
          Kathmandu's premier pharmaceutical destination since 2008. Experience world-class medical excellence and holistic wellness care.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <Button
            size="lg"
            asChild
            className="h-20 px-12 rounded-[2rem] text-xl font-black bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_10px_40px_rgba(var(--primary),0.3)] group transition-all"
          >
            <a href="https://wa.me/9779816346764?text=Hello, I would like to book a consultation." target="_blank" rel="noopener noreferrer">
              START YOUR CARE
              <ArrowRight className="w-6 h-6 ml-3 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            asChild
            className="h-20 px-12 rounded-[2rem] text-xl font-black border-border hover:bg-foreground/5 bg-transparent text-foreground backdrop-blur-sm"
          >
            <a href="#products">BROWSE PRODUCTS</a>
          </Button>
        </motion.div>

        {/* Stats Section with Glass Effect */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-2 md:grid-cols-4 gap-12 mt-32 border-t border-border/50 pt-16"
        >
          {[
            { value: '15+', label: 'YEARS EXP.', icon: Activity },
            { value: '50K+', label: 'CUSTOMERS', icon: ShieldCheck },
            { value: '2K+', label: 'PRODUCTS', icon: Zap },
            { value: '24/7', label: 'SUPPORT', icon: Activity },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center group cursor-default">
              <div className="text-4xl md:text-5xl font-black text-foreground group-hover:text-primary transition-all duration-500 transform group-hover:scale-110 mb-2">
                {stat.value}
              </div>
              <div className="text-[10px] font-black tracking-[0.3em] text-muted-foreground uppercase opacity-60 group-hover:opacity-100 transition-opacity">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Decorative Gradient Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,hsla(var(--primary),0.05)_0%,transparent_70%)] pointer-events-none" />
    </section>
  )
}

'use client'

import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import { PlayCircle, Image as ImageIcon, ArrowRight } from 'lucide-react'
import { Card } from '@/components/ui/card'

export function MedicalGallery() {
    const works = [
        {
            type: 'image',
            title: 'Modern Pharmacy Interior',
            category: 'Facility',
            url: 'https://images.unsplash.com/photo-1587854692152-cbe660dbbb88?auto=format&fit=crop&q=80&w=1000',
        },
        {
            type: 'video',
            title: 'Expert Consultation In-action',
            category: 'Service',
            url: 'https://images.unsplash.com/photo-1576091160550-217359f4ecf8?auto=format&fit=crop&q=80&w=1000',
        },
        {
            type: 'image',
            title: 'Premium Wellness Products',
            category: 'Products',
            url: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=1000',
        },
        {
            type: 'image',
            title: 'Our Dedicated Team',
            category: 'Team',
            url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1000',
        },
        {
            type: 'video',
            title: 'High-Tech Storage System',
            category: 'Tech',
            url: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=1000',
        },
        {
            type: 'image',
            title: 'Community Health Program',
            category: 'Community',
            url: 'https://images.unsplash.com/photo-1586773860418-d3b3f998dd97?auto=format&fit=crop&q=80&w=1000',
        },
    ]

    return (
        <section id="works" className="py-32 bg-background overflow-hidden relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
                    <div className="space-y-6">
                        <Badge variant="outline" className="px-6 py-2 border-primary/20 bg-primary/5 text-primary rounded-full backdrop-blur-xl">
                            VISUAL SHOWCASE
                        </Badge>
                        <h2 className="text-6xl md:text-[5.5rem] font-black text-foreground tracking-[ -0.05em] leading-[0.9]">
                            OUR <span className="text-primary italic">GALLERY.</span>
                        </h2>
                        <p className="text-foreground/50 text-xl md:text-2xl max-w-2xl font-medium leading-relaxed">
                            Inside Kathmandu's most advanced pharmaceutical facility. Excellence in clinical care, medical research, and customer wellbeing.
                        </p>
                    </div>
                    <motion.a
                        href="#contact"
                        whileHover={{ x: 10 }}
                        className="flex items-center gap-3 text-primary font-black tracking-widest uppercase text-base group"
                    >
                        Schedule a Visit <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                    </motion.a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {works.map((work, idx) => {
                        const galleryImages = [
                            "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2080&auto=format&fit=crop", // Facility
                            "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop", // Team
                            "https://images.unsplash.com/photo-1599493758264-36cc360fa799?q=80&w=2070&auto=format&fit=crop", // Storage
                            "https://images.unsplash.com/photo-1631217818202-90af4a92d992?q=80&w=2069&auto=format&fit=crop", // Clinic
                            "https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=2070&auto=format&fit=crop", // Laboratory
                            "https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?q=80&w=2034&auto=format&fit=crop", // Care
                        ]

                        return (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1, duration: 0.8 }}
                                viewport={{ once: true }}
                            >
                                <Card className="group relative aspect-[4/5] overflow-hidden border-none bg-muted dark:bg-zinc-900 rounded-[3.5rem] cursor-pointer shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] hover:shadow-primary/20 transition-all duration-700">
                                    <img
                                        src={galleryImages[idx]}
                                        alt={work.title}
                                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-700" />

                                    <div className="absolute inset-0 p-12 flex flex-col justify-end transform translate-y-10 group-hover:translate-y-0 transition-transform duration-700">
                                        <div className="flex items-center gap-3 mb-6">
                                            <Badge className="bg-white/10 backdrop-blur-xl text-white border-white/10 rounded-full px-4 py-1.5 text-xs font-black tracking-widest uppercase">
                                                {work.category}
                                            </Badge>
                                            {work.type === 'video' && (
                                                <div className="w-10 h-10 rounded-full bg-primary/30 backdrop-blur-xl flex items-center justify-center">
                                                    <PlayCircle className="w-5 h-5 text-primary" />
                                                </div>
                                            )}
                                        </div>
                                        <h3 className="text-4xl font-black text-white mb-4 leading-[0.95] tracking-tighter">
                                            {work.title}
                                        </h3>
                                        <div className="w-20 h-1.5 bg-primary transform scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-700" />
                                    </div>

                                    {/* High-end Reflection Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />

                                    {/* Subtle Border Glow */}
                                    <div className="absolute inset-0 border-[1px] border-primary/0 group-hover:border-primary/40 transition-all duration-700 rounded-[3.5rem]" />
                                </Card>
                            </motion.div>
                        )
                    })}
                </div>
            </div>

            {/* Dynamic Background Glow */}
            <div className="absolute bottom-0 left-1/4 w-[1000px] h-[600px] bg-secondary/5 rounded-full blur-[200px] -ml-96 pointer-events-none" />
        </section>
    )
}

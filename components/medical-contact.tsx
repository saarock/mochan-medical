'use client'

import React from "react"
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react'
import { toast } from 'sonner'
import { motion } from 'framer-motion'

export function MedicalContact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' })
  const [loading, setLoading] = useState(false)

  const contactInfo = [
    {
      icon: Phone,
      label: 'Phone',
      value: '+977-9816346764',
      href: 'tel:+977-9816346764',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'info@shankatspharmacy.com',
      href: 'mailto:info@shankatspharmacy.com',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Kathmandu, Nepal',
      href: '#',
    },
    {
      icon: Clock,
      label: 'Hours',
      value: '9 AM - 9 PM Daily',
      href: '#',
    },
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const mailtoLink = `mailto:info@shankatspharmacy.com?subject=Contact from ${formData.name}&body=Name: ${formData.name}%0AEmail: ${formData.email}%0APhone: ${formData.phone}%0A%0AMessage:%0A${formData.message}`
      window.location.href = mailtoLink

      toast.success('Thank you! We will get back to you soon.')
      setFormData({ name: '', email: '', phone: '', message: '' })
    } catch {
      toast.error('Failed to send message')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-20 space-y-6">
          <Badge variant="outline" className="border-primary/20 bg-primary/5 text-primary">
            CONNECT
          </Badge>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black tracking-tighter text-white uppercase"
          >
            LET'S <span className="text-primary italic">TALK.</span>
          </motion.h2>
          <p className="text-white/50 text-xl max-w-2xl mx-auto font-medium">
            Have questions about medicines or health services? Our experts are ready to assist you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info Cards */}
          <div className="space-y-6">
            {contactInfo.map((info, idx) => {
              const Icon = info.icon
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card
                    className="border-white/5 bg-zinc-900/50 hover:bg-zinc-800 transition-all duration-300 group cursor-pointer rounded-2xl"
                  >
                    <CardContent className="p-6">
                      <a href={info.href} className="flex items-center gap-6">
                        <div className="w-12 h-12 rounded-xl bg-white/5 group-hover:bg-primary/20 flex items-center justify-center flex-shrink-0 transition-colors">
                          <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs font-bold tracking-widest text-white/30 uppercase">{info.label}</p>
                          <p className="text-lg font-bold text-white group-hover:text-primary transition-colors">
                            {info.value}
                          </p>
                        </div>
                      </a>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <Card className="border-white/5 bg-zinc-900/50 rounded-[2.5rem] overflow-hidden">
              <CardHeader className="p-10 pb-6">
                <CardTitle className="text-3xl font-black text-white">SEND A MESSAGE</CardTitle>
                <CardDescription className="text-white/40 text-lg">We typically respond within 2 hours during business hours.</CardDescription>
              </CardHeader>
              <CardContent className="p-10 pt-0">
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label htmlFor="name" className="text-white/60 font-bold tracking-wider text-xs">FULL NAME</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        required
                        className="h-14 bg-white/5 border-white/5 focus:border-primary/50 rounded-xl text-white placeholder:text-white/10"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label htmlFor="email" className="text-white/60 font-bold tracking-wider text-xs">EMAIL ADDRESS</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        required
                        className="h-14 bg-white/5 border-white/5 focus:border-primary/50 rounded-xl text-white placeholder:text-white/10"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="phone" className="text-white/60 font-bold tracking-wider text-xs">PHONE NUMBER (OPTIONAL)</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+977-XXXXXXXXXX"
                      className="h-14 bg-white/5 border-white/5 focus:border-primary/50 rounded-xl text-white placeholder:text-white/10"
                    />
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="message" className="text-white/60 font-bold tracking-wider text-xs">YOUR MESSAGE</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="How can we help you today?"
                      rows={5}
                      required
                      className="bg-white/5 border-white/5 focus:border-primary/50 rounded-2xl text-white placeholder:text-white/10 resize-none p-6"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full h-16 bg-primary hover:bg-primary/90 text-black font-black text-lg rounded-2xl shadow-[0_0_20px_rgba(var(--primary),0.2)] transition-all hover:shadow-[0_0_30px_rgba(var(--primary),0.4)]"
                  >
                    {loading ? 'SENDING...' : (
                      <>
                        <Send className="w-5 h-5 mr-3" />
                        SEND MESSAGE
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

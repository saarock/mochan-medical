'use client'

import React from 'react'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react'
import { toast } from 'sonner'

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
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
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Send email via mailto
      const mailtoLink = `mailto:info@shankatspharmacy.com?subject=New Contact from ${formData.name}&body=Name: ${formData.name}%0AEmail: ${formData.email}%0APhone: ${formData.phone}%0A%0AMessage:%0A${formData.message}`
      window.location.href = mailtoLink

      // Show success toast
      toast.success('Email prepared! Your default email client will open.')

      // Reset form
      setFormData({ name: '', email: '', phone: '', message: '' })
    } catch (error) {
      toast.error('Failed to send message')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Get In <span className="text-primary">Touch</span>
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Have questions? We're here to help. Contact us through any of these channels.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-6 animate-slide-left">
            {contactInfo.map((info, idx) => {
              const Icon = info.icon
              return (
                <a
                  key={idx}
                  href={info.href}
                  className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-all cursor-pointer group hover:scale-105 hover:translate-x-2 duration-200"
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0 group-hover:shadow-lg transition-shadow">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-foreground/60 mb-1">{info.label}</p>
                    <p className="font-bold text-foreground hover:text-primary transition-colors">
                      {info.value}
                    </p>
                  </div>
                </a>
              )
            })}

            {/* Quick Actions */}
            <div className="space-y-3 pt-6">
              <p className="text-sm font-semibold text-foreground/60 mb-3">Quick Actions</p>
              <a href="tel:+977-9816346764">
                <Button className="w-full bg-gradient-to-r from-primary to-accent text-white border-0 hover:scale-105 transition-transform duration-200">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Now
                </Button>
              </a>
              <a href="mailto:info@shankatspharmacy.com">
                <Button variant="outline" className="w-full border-border bg-transparent hover:scale-105 transition-transform duration-200">
                  <Mail className="w-4 h-4 mr-2" />
                  Send Email
                </Button>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-2 space-y-4 p-8 rounded-2xl bg-card border border-border animate-slide-right"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="hover:scale-105 transition-transform duration-200">
                <label className="text-sm font-semibold mb-2 block text-foreground">Name</label>
                <Input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                  className="bg-background border-border focus:border-primary/50"
                />
              </div>
              <div className="hover:scale-105 transition-transform duration-200">
                <label className="text-sm font-semibold mb-2 block text-foreground">Email</label>
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                  className="bg-background border-border focus:border-primary/50"
                />
              </div>
            </div>

            <div className="hover:scale-105 transition-transform duration-200">
              <label className="text-sm font-semibold mb-2 block text-foreground">
                Phone Number
              </label>
              <Input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+977-XXXXXXXXXX"
                className="bg-background border-border focus:border-primary/50"
              />
            </div>

            <div className="hover:scale-105 transition-transform duration-200">
              <label className="text-sm font-semibold mb-2 block text-foreground">Message</label>
              <Textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us how we can help..."
                rows={5}
                required
                className="bg-background border-border focus:border-primary/50 resize-none"
              />
            </div>

            <div className="hover:scale-105 transition-transform duration-200">
              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-primary to-accent text-white border-0 h-11 text-base"
              >
                {loading ? (
                  'Sending...'
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </>
                )}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

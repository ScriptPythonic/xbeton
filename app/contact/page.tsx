"use client"

import type React from "react"
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react"
import { useState } from "react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { ScrollAnimatedSection } from "@/components/scroll-animated-section"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
    projectType: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      {/* Hero */}
      <section className="relative pt-40 pb-20 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-glow"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <ScrollAnimatedSection variant="slideUp">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">Let's Connect</h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Questions about XBETON? Our team is ready to help with quotes, specifications, and technical support.
            </p>
          </ScrollAnimatedSection>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: Phone,
                label: "Call Us",
                value: "727-641-2822",
                desc: "Available Mon-Fri 9am-6pm EST",
              },
              {
                icon: Mail,
                label: "Email",
                value: "shah@Xbeton.us",
                desc: "Response within 24 hours",
              },
              {
                icon: MapPin,
                label: "Contact",
                value: "Shah Aryana",
                desc: "Xbeton LLC Representative",
              },
            ].map((contact, idx) => {
              const Icon = contact.icon
              return (
                <ScrollAnimatedSection
                  key={idx}
                  variant="scale"
                  delay={idx * 100}
                  className="p-8 rounded-xl border border-border bg-card/50 text-center"
                >
                  <Icon className="w-10 h-10 text-accent mx-auto mb-4" />
                  <h3 className="text-lg font-bold mb-2">{contact.label}</h3>
                  <p className="font-medium mb-2">{contact.value}</p>
                  <p className="text-sm text-muted-foreground">{contact.desc}</p>
                </ScrollAnimatedSection>
              )
            })}
          </div>

          <div className="grid md:grid-cols-2 gap-16">
            {/* Form */}
            <ScrollAnimatedSection variant="slideLeft">
              <h2 className="text-3xl font-bold mb-8">Get in Touch</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="px-4 py-3 bg-card border border-border rounded-lg placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                    required
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    className="px-4 py-3 bg-card border border-border rounded-lg placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                    required
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="company"
                    placeholder="Company Name"
                    value={formData.company}
                    onChange={handleChange}
                    className="px-4 py-3 bg-card border border-border rounded-lg placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    className="px-4 py-3 bg-card border border-border rounded-lg placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                  />
                </div>
                <select
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                >
                  <option value="">Select Project Type</option>
                  <option value="residential">Residential</option>
                  <option value="commercial">Commercial</option>
                  <option value="industrial">Industrial</option>
                  <option value="mixed">Mixed-Use</option>
                  <option value="other">Other</option>
                </select>
                <textarea
                  name="message"
                  placeholder="Tell us about your project..."
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className="w-full px-4 py-3 bg-card border border-border rounded-lg placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-all resize-none"
                  required
                ></textarea>
                <button
                  type="submit"
                  className="w-full bg-accent text-accent-foreground px-8 py-3 rounded-lg font-bold hover:shadow-lg hover:shadow-accent/50 transition-all flex items-center justify-center gap-2 transform hover:scale-105"
                >
                  Send Message <Send className="w-4 h-4" />
                </button>
              </form>
              {submitted && (
                <div className="mt-4 p-4 bg-accent/10 border border-accent rounded-lg flex items-center gap-2 animate-slide-in-up">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <p className="text-sm">Message sent! We'll be in touch shortly.</p>
                </div>
              )}
            </ScrollAnimatedSection>

            {/* Information */}
            <ScrollAnimatedSection variant="slideRight">
              <h2 className="text-3xl font-bold mb-8">Why Reach Out?</h2>
              <div className="space-y-6">
                {[
                  {
                    title: "Technical Support",
                    desc: "Get answers to specific questions about our products.",
                  },
                  {
                    title: "Project Consultation",
                    desc: "Discuss how XBETON can optimize your construction needs.",
                  },
                  {
                    title: "Pricing & Quotes",
                    desc: "Receive competitive quotes for your project requirements.",
                  },
                  {
                    title: "Samples & Documentation",
                    desc: "Request product samples, technical data sheets, and certifications.",
                  },
                  {
                    title: "Partnership Opportunities",
                    desc: "Explore distribution and partnership programs.",
                  },
                  {
                    title: "Training & Webinars",
                    desc: "Access educational resources and technical training.",
                  },
                ].map((item, idx) => (
                  <ScrollAnimatedSection
                    key={idx}
                    variant="slideUp"
                    delay={idx * 50}
                    className="p-4 rounded-lg border border-border bg-card/30"
                  >
                    <h3 className="font-bold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </ScrollAnimatedSection>
                ))}
              </div>
            </ScrollAnimatedSection>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-card/30 border-y border-border">
        <div className="max-w-3xl mx-auto">
          <ScrollAnimatedSection variant="slideUp" className="mb-12">
            <h2 className="text-4xl font-bold text-center">Frequently Asked Questions</h2>
          </ScrollAnimatedSection>
          <div className="space-y-6">
            {[
              {
                q: "What is the minimum order quantity?",
                a: "We work with projects of all sizes. Contact us for details on your specific needs.",
              },
              {
                q: "How long does delivery take?",
                a: "Standard lead time is 4-6 weeks. Rush orders available on case-by-case basis.",
              },
              {
                q: "Do you offer technical support?",
                a: "Yes, our engineering team provides full technical support for design and installation.",
              },
              {
                q: "Are your products certified?",
                a: "Yes, all products are third-party tested and certified to exceed industry standards.",
              },
              {
                q: "Do you ship internationally?",
                a: "Currently we focus on North American markets. Contact us for international inquiries.",
              },
              {
                q: "Can you customize products?",
                a: "Yes, we offer custom sizes, strengths, and finishes for specific applications.",
              },
            ].map((item, idx) => (
              <ScrollAnimatedSection
                key={idx}
                variant="slideUp"
                delay={idx * 60}
                className="p-6 rounded-xl border border-border bg-background"
              >
                <h3 className="font-bold mb-3 text-lg">{item.q}</h3>
                <p className="text-muted-foreground">{item.a}</p>
              </ScrollAnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

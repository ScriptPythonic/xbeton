"use client"

import { CheckCircle, Zap, Shield, Layers, Lightbulb } from "lucide-react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { ScrollAnimatedSection } from "@/components/scroll-animated-section"

export default function ProductsPage() {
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
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
              Our <span className="text-accent">Product Line</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Comprehensive AAC solutions engineered for modern construction demands. From standard blocks to
              specialized applications.
            </p>
          </ScrollAnimatedSection>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                title: "Standard AAC Blocks",
                desc: "Engineered for residential, multi-family, and commercial construction.",
                features: ["100mm to 300mm widths", "Full dimension variety", "Lightweight design", "Cost-effective"],
                icon: Layers,
              },
              {
                title: "Reinforced AAC Panels",
                desc: "Pre-manufactured panels with integrated reinforcement for rapid construction.",
                features: ["Factory finished", "Precision engineered", "Quick installation", "Reduced waste"],
                icon: Shield,
              },
              {
                title: "Specialty Grade Blocks",
                desc: "High-performance blocks for fire-rated and acoustic-critical applications.",
                features: ["Fire-rated variants", "Acoustic optimization", "Enhanced durability", "Industrial grade"],
                icon: Zap,
              },
              {
                title: "Nano-Graphene Enhanced",
                desc: "Our proprietary nano-graphene infusion for maximum performance.",
                features: ["200% stronger", "Superior insulation", "Extended lifespan", "Sustainable"],
                icon: Lightbulb,
              },
            ].map((product, idx) => {
              const Icon = product.icon
              return (
                <ScrollAnimatedSection
                  key={idx}
                  variant="slideUp"
                  delay={idx * 100}
                  className="p-8 rounded-xl border border-border bg-card/50 hover:bg-card/80 transition-all"
                >
                  <Icon className="w-12 h-12 text-accent mb-6" />
                  <h3 className="text-2xl font-bold mb-3">{product.title}</h3>
                  <p className="text-muted-foreground mb-6">{product.desc}</p>
                  <div className="space-y-3">
                    {product.features.map((feature, fidx) => (
                      <div key={fidx} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </ScrollAnimatedSection>
              )
            })}
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-card/30 border-y border-border">
        <div className="max-w-7xl mx-auto">
          <ScrollAnimatedSection variant="slideUp" className="mb-16">
            <h2 className="text-4xl font-bold text-center">Technical Specifications</h2>
          </ScrollAnimatedSection>
          <ScrollAnimatedSection variant="scale" className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4 font-bold">Property</th>
                  <th className="text-left py-4 px-4 font-bold">Standard AAC</th>
                  <th className="text-left py-4 px-4 font-bold">Reinforced Panel</th>
                  <th className="text-left py-4 px-4 font-bold">Nano-Graphene</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { prop: "Compressive Strength", std: "3.5-5 MPa", rein: "6-8 MPa", nano: "7-10 MPa" },
                  { prop: "Fire Rating", std: "4 hours", rein: "6 hours", nano: "8+ hours" },
                  { prop: "Thermal R-Value", std: "R-15", rein: "R-18", nano: "R-22" },
                  { prop: "Density", std: "550 kg/m³", rein: "600 kg/m³", nano: "650 kg/m³" },
                  { prop: "Water Absorption", std: "8-10%", rein: "6-8%", nano: "3-5%" },
                ].map((row, idx) => (
                  <tr key={idx} className="border-b border-border">
                    <td className="py-4 px-4 font-medium">{row.prop}</td>
                    <td className="py-4 px-4">{row.std}</td>
                    <td className="py-4 px-4">{row.rein}</td>
                    <td className="py-4 px-4 text-accent font-medium">{row.nano}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollAnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 text-center">
        <ScrollAnimatedSection variant="scale" className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Contact our team for product specifications, samples, or quotes.
          </p>
          <a
            href="/contact"
            className="inline-block bg-accent text-accent-foreground px-8 py-4 rounded-lg font-bold hover:shadow-lg hover:shadow-accent/50 transition-all transform hover:scale-105"
          >
            Request Samples
          </a>
        </ScrollAnimatedSection>
      </section>

      <Footer />
    </div>
  )
}

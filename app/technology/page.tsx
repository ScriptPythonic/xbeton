"use client"

import { Zap, Leaf, TrendingUp, Lock } from "lucide-react"
import Image from "next/image"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { ScrollAnimatedSection } from "@/components/scroll-animated-section"

export default function TechnologyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      {/* Hero */}
      <section className="relative pt-40 pb-20 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse-glow"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <ScrollAnimatedSection variant="slideUp">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
              Nano-Graphene <span className="text-accent">Innovation</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Patented nano-graphene reinforcement technology that revolutionizes AAC performance, durability, and
              sustainability.
            </p>
          </ScrollAnimatedSection>
        </div>
      </section>

      {/* Technology Overview */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
            <ScrollAnimatedSection variant="slideLeft">
              <h2 className="text-4xl font-bold mb-6 text-balance">How Nano-Graphene Works</h2>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                Nano-graphene particles are integrated during manufacturing, creating a molecular matrix that
                dramatically enhances structural integrity and thermal performance.
              </p>
              <ul className="space-y-4">
                {[
                  "Molecular-level reinforcement",
                  "Enhanced molecular bonding",
                  "Improved permeability control",
                  "Superior thermal conductivity",
                ].map((item, idx) => (
                  <ScrollAnimatedSection
                    key={idx}
                    variant="slideLeft"
                    delay={idx * 50}
                    className="flex items-center gap-3"
                  >
                    <Zap className="w-5 h-5 text-accent flex-shrink-0" />
                    <span>{item}</span>
                  </ScrollAnimatedSection>
                ))}
              </ul>
            </ScrollAnimatedSection>
            <ScrollAnimatedSection
              variant="slideRight"
              delay={200}
              className="relative h-96 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl border border-border/50 overflow-hidden group"
            >
              <Image
                src="/nanographite.png"
                alt="Nano-graphene structure"
                width={800}
                height={400}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </ScrollAnimatedSection>
          </div>

          {/* Key Innovations */}
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: TrendingUp,
                title: "Performance Metrics",
                metrics: ["200% Compressive Strength", "400% Permeability Reduction", "100% Flexural Strength"],
              },
              {
                icon: Leaf,
                title: "Sustainability",
                metrics: ["Carbon-neutral manufacturing", "Reduced waste byproducts", "Long service life"],
              },
              {
                icon: Lock,
                title: "Durability",
                metrics: ["50-100 year lifespan", "Zero mold growth", "Permanent water resistance"],
              },
            ].map((innovation, idx) => {
              const Icon = innovation.icon
              return (
                <ScrollAnimatedSection
                  key={idx}
                  variant="scale"
                  delay={idx * 100}
                  className="p-8 rounded-xl border border-border bg-card/50"
                >
                  <Icon className="w-10 h-10 text-accent mb-4" />
                  <h3 className="text-xl font-bold mb-4">{innovation.title}</h3>
                  <ul className="space-y-2">
                    {innovation.metrics.map((metric, midx) => (
                      <li key={midx} className="text-sm text-muted-foreground">
                        • {metric}
                      </li>
                    ))}
                  </ul>
                </ScrollAnimatedSection>
              )
            })}
          </div>
        </div>
      </section>

      {/* Research & Development */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-card/30 border-y border-border">
        <div className="max-w-7xl mx-auto">
          <ScrollAnimatedSection variant="slideUp" className="mb-12">
            <h2 className="text-4xl font-bold text-center">Continuous Innovation</h2>
          </ScrollAnimatedSection>
          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                title: "Material Science",
                desc: "Ongoing research in nano-material engineering to push performance boundaries further.",
              },
              {
                title: "Manufacturing Excellence",
                desc: "State-of-the-art production facilities ensuring consistent quality and precision.",
              },
              {
                title: "Testing & Certification",
                desc: "Comprehensive third-party testing exceeding all industry standards and codes.",
              },
              {
                title: "Sustainable Practices",
                desc: "Commitment to eco-friendly manufacturing and carbon-neutral operations.",
              },
            ].map((item, idx) => (
              <ScrollAnimatedSection
                key={idx}
                variant="slideUp"
                delay={idx * 100}
                className="p-8 rounded-xl border border-border bg-background"
              >
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </ScrollAnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <ScrollAnimatedSection variant="slideUp" className="mb-12">
            <h2 className="text-4xl font-bold text-center">XBETON vs Traditional Materials</h2>
          </ScrollAnimatedSection>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                material: "CMU Blocks",
                weight: "Heavy",
                fireRating: "2-4 hours",
                cost: "Baseline",
                install: "Slow",
              },
              {
                material: "Steel Frame",
                weight: "Heavy",
                fireRating: "Limited",
                cost: "Expensive",
                install: "Moderate",
              },
              {
                material: "Wood Frame",
                weight: "Light",
                fireRating: "Poor",
                cost: "Moderate",
                install: "Fast",
              },
            ].map((comparison, idx) => (
              <ScrollAnimatedSection
                key={idx}
                variant="slideUp"
                delay={idx * 100}
                className="p-8 rounded-xl border border-border bg-card/50"
              >
                <h3 className="text-lg font-bold mb-4 text-muted-foreground">{comparison.material}</h3>
                <div className="space-y-2 text-sm">
                  <p>
                    Weight: <span className="text-foreground font-medium">{comparison.weight}</span>
                  </p>
                  <p>
                    Fire Rating: <span className="text-foreground font-medium">{comparison.fireRating}</span>
                  </p>
                  <p>
                    Cost: <span className="text-foreground font-medium">{comparison.cost}</span>
                  </p>
                  <div className="pt-4 border-t border-border mt-4">
                    <p className="text-accent font-bold">XBETON Advantage</p>
                  </div>
                </div>
              </ScrollAnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 text-center">
        <ScrollAnimatedSection variant="scale" className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold mb-6">Interested in Our Technology?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Download our technical white paper or schedule a consultation with our engineering team.
          </p>
          <a
            href="/contact"
            className="inline-block bg-accent text-accent-foreground px-8 py-4 rounded-lg font-bold hover:shadow-lg hover:shadow-accent/50 transition-all transform hover:scale-105"
          >
            Learn More
          </a>
        </ScrollAnimatedSection>
      </section>

      <Footer />
    </div>
  )
}

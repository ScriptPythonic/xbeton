"use client"

import { Building2, Home, Warehouse, Zap, Briefcase, Mountain } from "lucide-react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { ScrollAnimatedSection } from "@/components/scroll-animated-section"

export default function ApplicationsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      {/* Hero */}
      <section className="relative pt-40 pb-20 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse-glow"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <ScrollAnimatedSection variant="slideUp">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
              Applications & <span className="text-accent">Use Cases</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              From multi-family residential to industrial facilities, XBETON delivers superior performance across all
              construction types.
            </p>
          </ScrollAnimatedSection>
        </div>
      </section>

      {/* Applications Grid */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                icon: Building2,
                title: "High-Rise Commercial",
                desc: "Superior fire protection, lightweight load reduction, and acoustic insulation for modern office towers.",
                benefits: [
                  "Fire-rated to 8+ hours",
                  "Reduced structural load",
                  "Sound dampening",
                  "Rapid construction",
                ],
              },
              {
                icon: Home,
                title: "Multi-Family Residential",
                desc: "Cost-effective construction for apartments and condos with excellent soundproofing between units.",
                benefits: ["30-40% cost savings", "Noise isolation", "Fast installation", "Thermal efficiency"],
              },
              {
                icon: Warehouse,
                title: "Industrial Facilities",
                desc: "Heavy-duty construction for warehouses, factories, and manufacturing plants requiring durability.",
                benefits: ["High compressive strength", "Mold resistance", "Long lifespan", "Maintenance-free"],
              },
              {
                icon: Briefcase,
                title: "Office & Corporate",
                desc: "Modern workspaces with flexibility, sustainability, and excellent environmental performance.",
                benefits: ["Flexible layouts", "Sustainable", "Professional appearance", "Energy efficient"],
              },
              {
                icon: Zap,
                title: "Infrastructure Projects",
                desc: "Critical infrastructure requiring maximum fire safety, durability, and structural reliability.",
                benefits: [
                  "Maximum fire protection",
                  "Tested to 6500°F",
                  "Certified materials",
                  "Long-term durability",
                ],
              },
              {
                icon: Mountain,
                title: "Mixed-Use Development",
                desc: "Complex projects combining residential, commercial, and retail in one integrated structure.",
                benefits: ["Versatile solutions", "Cost optimization", "Sustainability", "Design flexibility"],
              },
            ].map((app, idx) => {
              const Icon = app.icon
              return (
                <ScrollAnimatedSection
                  key={idx}
                  variant="slideUp"
                  delay={idx * 80}
                  className="p-8 rounded-xl border border-border bg-card/50 hover:bg-card/80 transition-all"
                >
                  <Icon className="w-12 h-12 text-accent mb-4" />
                  <h3 className="text-2xl font-bold mb-3">{app.title}</h3>
                  <p className="text-muted-foreground mb-6">{app.desc}</p>
                  <div className="space-y-2">
                    {app.benefits.map((benefit, bidx) => (
                      <div key={bidx} className="text-sm flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
                        {benefit}
                      </div>
                    ))}
                  </div>
                </ScrollAnimatedSection>
              )
            })}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-card/30 border-y border-border">
        <div className="max-w-7xl mx-auto">
          <ScrollAnimatedSection variant="slideUp" className="mb-16">
            <h2 className="text-4xl font-bold text-center">Success Stories</h2>
          </ScrollAnimatedSection>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Downtown Urban Tower",
                location: "Major Metropolitan Area",
                details: "45-story mixed-use development",
                results: "35% cost reduction, 40% faster construction",
              },
              {
                title: "Sustainable Housing Complex",
                location: "Growth Market Region",
                details: "500-unit multi-family project",
                results: "25% energy savings, LEED Gold certification",
              },
              {
                title: "Industrial Manufacturing Hub",
                location: "Industrial Corridor",
                details: "250,000 sq ft facility",
                results: "Zero maintenance issues, expanded operations",
              },
            ].map((study, idx) => (
              <ScrollAnimatedSection
                key={idx}
                variant="scale"
                delay={idx * 100}
                className="p-8 rounded-xl border border-border bg-background"
              >
                <h3 className="text-xl font-bold mb-2">{study.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{study.location}</p>
                <p className="text-sm mb-4">{study.details}</p>
                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-accent font-medium">{study.results}</p>
                </div>
              </ScrollAnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 text-center">
        <ScrollAnimatedSection variant="scale" className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold mb-6">Ready for Your Project?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Let's discuss how XBETON can optimize your specific construction needs.
          </p>
          <a
            href="/contact"
            className="inline-block bg-accent text-accent-foreground px-8 py-4 rounded-lg font-bold hover:shadow-lg hover:shadow-accent/50 transition-all transform hover:scale-105"
          >
            Schedule Consultation
          </a>
        </ScrollAnimatedSection>
      </section>

      <Footer />
    </div>
  )
}

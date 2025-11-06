"use client"

import { Shield, Zap, Lightbulb, TrendingUp, Leaf, Award, Clock, DollarSign } from "lucide-react"
import Image from "next/image"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { ScrollAnimatedSection } from "@/components/scroll-animated-section"

export default function BenefitsPage() {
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
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance flex items-center gap-4 flex-wrap">
              Why Choose <Image src="/image.png" alt="XBETON" width={200} height={60} className="h-12 md:h-16 w-auto object-contain" />?
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Comprehensive advantages that deliver real value to contractors, developers, architects, and engineers.
            </p>
          </ScrollAnimatedSection>
        </div>
      </section>

      {/* Main Benefits */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                icon: Shield,
                title: "Fire Safety Excellence",
                desc: "Fire-tested up to 6500°F with 4-12 hour fire ratings.",
                details: [
                  "Exceeds building code requirements",
                  "Reduces insurance premiums",
                  "Perfect for high-occupancy buildings",
                  "Peace of mind for residents",
                ],
              },
              {
                icon: DollarSign,
                title: "Cost Efficiency",
                desc: "30-40% cheaper than steel, wood, and traditional CMU.",
                details: [
                  "Lower material costs",
                  "Reduced installation labor",
                  "Fewer structural supports needed",
                  "Faster project completion",
                ],
              },
              {
                icon: Lightbulb,
                title: "Lightweight Performance",
                desc: "One-third lighter than CMU blocks reduces structural loads.",
                details: [
                  "Reduced foundation requirements",
                  "Lower transportation costs",
                  "Easier installation process",
                  "Less equipment needed",
                ],
              },
              {
                icon: Zap,
                title: "Superior Durability",
                desc: "Nano-graphene technology delivers 50-100 year lifespan.",
                details: [
                  "Mold and moisture resistant",
                  "Zero degradation over time",
                  "Weather-resistant properties",
                  "Extended building life",
                ],
              },
              {
                icon: Leaf,
                title: "Environmental Benefits",
                desc: "Sustainable construction material supporting LEED certifications.",
                details: [
                  "Carbon-neutral manufacturing",
                  "Recyclable materials",
                  "Energy-efficient properties",
                  "Reduced construction waste",
                ],
              },
              {
                icon: Award,
                title: "Quality & Certification",
                desc: "Fully certified and tested to exceed all industry standards.",
                details: [
                  "Third-party verified",
                  "Code compliant nationwide",
                  "Consistent quality assurance",
                  "Professional specifications",
                ],
              },
              {
                icon: Clock,
                title: "Fast Construction",
                desc: "Precision-engineered blocks accelerate project timelines.",
                details: [
                  "Pre-fabricated panel options",
                  "Reduced on-site assembly time",
                  "Weather-resistant installation",
                  "Earlier occupancy",
                ],
              },
              {
                icon: TrendingUp,
                title: "Market Advantage",
                desc: "Stay ahead of industry trends with advanced technology.",
                details: [
                  "Competitive differentiation",
                  "Premium project positioning",
                  "Growing market demand",
                  "Future-proof investment",
                ],
              },
            ].map((benefit, idx) => {
              const Icon = benefit.icon
              return (
                <ScrollAnimatedSection
                  key={idx}
                  variant="slideUp"
                  delay={idx * 70}
                  className="p-8 rounded-xl border border-border bg-card/50 hover:bg-card/80 transition-all"
                >
                  <Icon className="w-12 h-12 text-accent mb-4" />
                  <h3 className="text-2xl font-bold mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground mb-6">{benefit.desc}</p>
                  <ul className="space-y-2">
                    {benefit.details.map((detail, didx) => (
                      <li key={didx} className="text-sm flex items-center gap-2">
                        <span className="w-1 h-1 bg-accent rounded-full"></span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </ScrollAnimatedSection>
              )
            })}
          </div>
        </div>
      </section>

      {/* Comparison Chart */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-card/30 border-y border-border">
        <div className="max-w-7xl mx-auto">
          <ScrollAnimatedSection variant="slideUp" className="mb-12">
            <h2 className="text-4xl font-bold text-center">Feature Comparison</h2>
          </ScrollAnimatedSection>
          <ScrollAnimatedSection variant="scale" className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4 font-bold">Feature</th>
                  <th className="text-center py-4 px-4 font-bold">XBETON</th>
                  <th className="text-center py-4 px-4 font-bold">CMU</th>
                  <th className="text-center py-4 px-4 font-bold">Steel</th>
                  <th className="text-center py-4 px-4 font-bold">Wood</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: "Fire Rating", xbeton: "8+ hours", cmu: "2-4 hours", steel: "Limited", wood: "Poor" },
                  { feature: "Cost", xbeton: "30-40% Less", cmu: "Baseline", steel: "50% More", wood: "Moderate" },
                  { feature: "Weight", xbeton: "Light", cmu: "Heavy", steel: "Heavy", wood: "Light" },
                  { feature: "Installation", xbeton: "Fast", cmu: "Moderate", steel: "Slow", wood: "Fast" },
                  { feature: "Longevity", xbeton: "50-100 yrs", cmu: "40-60 yrs", steel: "50 yrs", wood: "30-50 yrs" },
                  { feature: "Mold Resistance", xbeton: "Excellent", cmu: "Fair", steel: "Fair", wood: "Poor" },
                  { feature: "Sustainability", xbeton: "High", cmu: "Low", steel: "Moderate", wood: "Good" },
                ].map((row, idx) => (
                  <tr key={idx} className="border-b border-border">
                    <td className="py-4 px-4 font-medium">{row.feature}</td>
                    <td className="py-4 px-4 text-center font-medium text-accent">{row.xbeton}</td>
                    <td className="py-4 px-4 text-center">{row.cmu}</td>
                    <td className="py-4 px-4 text-center">{row.steel}</td>
                    <td className="py-4 px-4 text-center">{row.wood}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollAnimatedSection>
        </div>
      </section>

      {/* ROI Calculator */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <ScrollAnimatedSection variant="slideUp" className="mb-12">
            <h2 className="text-4xl font-bold text-center">Cost Savings Calculator</h2>
          </ScrollAnimatedSection>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { label: "Typical CMU Project", cost: "$100 (baseline)" },
              { label: "Material Savings", cost: "-$30-40" },
              { label: "XBETON Cost", cost: "$60-70" },
              { label: "Installation Time", cost: "-40%" },
              { label: "Labor Savings", cost: "-$15-20" },
              { label: "Total Savings", cost: "$45-60 per unit" },
            ].map((item, idx) => (
              <ScrollAnimatedSection
                key={idx}
                variant="scale"
                delay={idx * 80}
                className={`p-6 rounded-xl border ${
                  idx === 5 ? "border-accent bg-accent/10" : "border-border bg-card/50"
                } text-center`}
              >
                <p className="text-sm text-muted-foreground mb-2">{item.label}</p>
                <p className={`text-2xl font-bold ${idx === 5 ? "text-accent" : ""}`}>{item.cost}</p>
              </ScrollAnimatedSection>
            ))}
          </div>
          <p className="text-center text-muted-foreground mt-8">*Based on typical construction project analysis</p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 text-center">
        <ScrollAnimatedSection variant="scale" className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold mb-6">Experience the XBETON Advantage</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join leading developers and contractors who are choosing XBETON for superior performance and value.
          </p>
          <a
            href="/contact"
            className="inline-block bg-accent text-accent-foreground px-8 py-4 rounded-lg font-bold hover:shadow-lg hover:shadow-accent/50 transition-all transform hover:scale-105"
          >
            Get Your Quote Today
          </a>
        </ScrollAnimatedSection>
      </section>

      <Footer />
    </div>
  )
}

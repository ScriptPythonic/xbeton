"use client"

import { ArrowRight, Zap, Shield, Lightbulb, TrendingUp, Layers, Flame, Volume2 } from "lucide-react"
import { useState } from "react"
import Image from "next/image"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { ScrollAnimatedSection } from "@/components/scroll-animated-section"

export default function Home() {
  const [email, setEmail] = useState("")

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-40 pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Section Background Video */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <video
            src="/main.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/40" />
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary/15 rounded-full blur-3xl animate-pulse-glow"></div>
            <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/15 rounded-full blur-3xl animate-pulse-glow animation-delay-1000"></div>
            <div className="absolute top-1/2 right-1/3 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-pulse-glow animation-delay-2000"></div>
          </div>

          <div className="relative z-10 animate-fade-in">
            {/* Badge */}
            <ScrollAnimatedSection variant="slideDown" className="mb-8 inline-block">
              <span className="px-4 py-2 bg-card border border-accent/30 rounded-full text-sm font-semibold text-accent bg-gradient-to-r from-accent/10 to-secondary/10 backdrop-blur">
                🚀 Nano-Graphene Revolution in Construction
              </span>
            </ScrollAnimatedSection>

            {/* Main Heading */}
            <ScrollAnimatedSection variant="slideUp" delay={100} className="mb-8">
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-tight text-balance">
                The Future of{" "}
                <span className="bg-gradient-to-r from-accent via-secondary to-accent bg-clip-text text-transparent animate-pulse">
                  Construction
                </span>{" "}
                is Here
              </h1>
            </ScrollAnimatedSection>

            {/* Subheading */}
            <ScrollAnimatedSection variant="slideUp" delay={150} className="mb-8">
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl leading-relaxed font-light">
                Revolutionizing construction with Autoclaved Aerated Concrete enhanced by proprietary nano-graphene.
                Fire-tested to 6500°F, one-third lighter, and 30-40% cheaper than traditional materials.
              </p>
            </ScrollAnimatedSection>

            {/* CTA Buttons */}
            <ScrollAnimatedSection variant="slideUp" delay={200} className="mb-20 flex flex-col sm:flex-row gap-4">
              <a
                href="/contact"
                className="bg-gradient-to-r from-accent to-secondary text-accent-foreground px-8 py-4 rounded-lg font-bold text-lg hover:shadow-2xl hover:shadow-accent/40 transition-all duration-300 flex items-center gap-2 justify-center group transform hover:scale-105"
              >
                Request a Quote <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="/products"
                className="border-2 border-accent text-accent px-8 py-4 rounded-lg font-bold text-lg hover:bg-accent/10 transition-all duration-300 flex items-center gap-2 justify-center backdrop-blur"
              >
                Explore Products
              </a>
            </ScrollAnimatedSection>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-20">
              {[
                { value: "6500°F", label: "Fire Tested Rating", icon: Flame },
                { value: "1/3", label: "Lighter Than CMU", icon: Zap },
                { value: "40%", label: "Cost Savings", icon: TrendingUp },
              ].map((stat, idx) => (
                <ScrollAnimatedSection
                  key={idx}
                  variant="scale"
                  delay={idx * 100 + 250}
                  className="p-6 rounded-lg border border-border/50 bg-card/30 backdrop-blur hover:bg-card/50 transition-all duration-300 hover:border-accent/50 group"
                >
                  <stat.icon className="w-6 h-6 text-accent mb-3 group-hover:scale-110 transition-transform" />
                  <div className="text-3xl font-bold text-accent mb-2">{stat.value}</div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </ScrollAnimatedSection>
              ))}
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <ScrollAnimatedSection variant="slideUp" delay={400} className="max-w-7xl mx-auto relative">
          <div className="relative h-96 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl border border-border/50 overflow-hidden group">
            <video
              src="/main.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent group-hover:from-black/60 transition-all duration-500"></div>
          </div>
        </ScrollAnimatedSection>
      </section>

      {/* Key Features */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-card/20 to-background border-y border-border/50">
        <div className="max-w-7xl mx-auto">
          <ScrollAnimatedSection variant="slideUp" className="mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-4 text-balance flex items-center gap-4">
              Why <Image src="/image.png" alt="XBETON" width={200} height={60} className="h-12 md:h-16 w-auto object-contain" />?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
              Advanced science meets practical construction. Our nano-graphene enhanced AAC delivers superior
              performance across all metrics.
            </p>
          </ScrollAnimatedSection>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Shield,
                title: "Ultimate Fire Protection",
                desc: "Fire-tested to 6500°F with 4-12 hour fire ratings.",
                color: "from-red-500/20",
              },
              {
                icon: Zap,
                title: "Superior Performance",
                desc: "200% increase in compressive strength.",
                color: "from-yellow-500/20",
              },
              {
                icon: Lightbulb,
                title: "Lightweight",
                desc: "One-third lighter than traditional CMU.",
                color: "from-blue-500/20",
              },
              {
                icon: TrendingUp,
                title: "Cost Savings",
                desc: "30-40% cheaper than steel and wood.",
                color: "from-green-500/20",
              },
              {
                icon: Layers,
                title: "Mold Resistant",
                desc: "Nano-graphene prevents moisture.",
                color: "from-purple-500/20",
              },
              {
                icon: Volume2,
                title: "Soundproofing",
                desc: "Superior acoustic insulation properties.",
                color: "from-indigo-500/20",
              },
            ].map((feature, idx) => (
              <ScrollAnimatedSection
                key={idx}
                variant="slideUp"
                delay={idx * 50}
                className={`p-8 rounded-xl border border-border/50 bg-gradient-to-br ${feature.color} to-background hover:border-accent/50 transition-all duration-300 group hover:shadow-lg hover:shadow-accent/10`}
              >
                <div className="bg-gradient-to-br from-accent/20 to-secondary/20 rounded-lg p-3 w-fit mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
              </ScrollAnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Market Opportunity */}
      <section className="py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <ScrollAnimatedSection variant="slideLeft">
              <h2 className="text-5xl md:text-6xl font-bold mb-6 text-balance">Built for Every Project</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                From residential to high-rise, industrial to office. XBETON serves architects, engineers, developers,
                and contractors across North America.
              </p>
              <div className="space-y-4">
                {["Residential", "Multi-Family", "High-Rise", "Industrial", "Office", "Infrastructure"].map(
                  (item, idx) => (
                    <ScrollAnimatedSection
                      key={idx}
                      variant="slideLeft"
                      delay={idx * 50}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-card/50 transition-all group"
                    >
                      <div className="w-2 h-2 bg-gradient-to-r from-accent to-secondary rounded-full group-hover:scale-150 transition-transform"></div>
                      <span className="font-medium group-hover:text-accent transition-colors">{item} Projects</span>
                    </ScrollAnimatedSection>
                  ),
                )}
              </div>
            </ScrollAnimatedSection>
            <ScrollAnimatedSection
              variant="slideRight"
              delay={100}
              className="relative h-96 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl border border-border/50 overflow-hidden group"
            >
              <Image
                src="/construction-site-workers-building-with-aac-blocks.jpg"
                alt="Construction in progress"
                width={800}
                height={400}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </ScrollAnimatedSection>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-card/20 to-background border-y border-border/50">
        <div className="max-w-7xl mx-auto">
          <ScrollAnimatedSection variant="slideUp" className="mb-20">
            <h2 className="text-5xl font-bold text-center text-balance">Market Opportunity</h2>
          </ScrollAnimatedSection>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { label: "$12.8B", desc: "Global AAC Market (2025)" },
              { label: "$23.5B", desc: "Projected Market (2035)" },
              { label: "32%", desc: "North American Supply Gap" },
              { label: "6.3% CAGR", desc: "Annual Growth Rate" },
            ].map((stat, idx) => (
              <ScrollAnimatedSection
                key={idx}
                variant="scale"
                delay={idx * 100}
                className="text-center p-8 rounded-xl border border-border/50 bg-gradient-to-br from-card/50 to-background hover:border-accent/50 transition-all duration-300 group hover:shadow-lg hover:shadow-accent/10"
              >
                <div className="text-4xl md:text-5xl font-bold text-transparent bg-gradient-to-r from-accent to-secondary bg-clip-text mb-3 group-hover:scale-110 transition-transform">
                  {stat.label}
                </div>
                <p className="text-muted-foreground text-sm">{stat.desc}</p>
              </ScrollAnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-accent rounded-full blur-3xl animate-pulse-glow"></div>
        </div>
        <ScrollAnimatedSection variant="scale" className="max-w-3xl mx-auto relative z-10 text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-balance">Ready to Transform Your Projects?</h2>
          <p className="text-xl text-muted-foreground mb-10">
            Join the revolution in construction. Get your technical brochure or schedule a consultation today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-6 py-3 bg-card border border-border/50 rounded-lg placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
            />
            <button className="bg-gradient-to-r from-accent to-secondary text-accent-foreground px-8 py-3 rounded-lg font-bold hover:shadow-lg hover:shadow-accent/40 transition-all duration-300 transform hover:scale-105 whitespace-nowrap">
              Get Started
            </button>
          </div>
        </ScrollAnimatedSection>
      </section>

      <Footer />
    </div>
  )
}

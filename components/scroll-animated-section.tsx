"use client"

import type React from "react"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"

interface ScrollAnimatedSectionProps {
  children: React.ReactNode
  className?: string
  variant?: "fade" | "slideUp" | "slideLeft" | "slideRight" | "scale"
  delay?: number
}

export function ScrollAnimatedSection({
  children,
  className = "",
  variant = "slideUp",
  delay = 0,
}: ScrollAnimatedSectionProps) {
  const { ref, isInView } = useScrollAnimation()

  const animationClasses = {
    fade: "scroll-fade-in",
    slideUp: "scroll-slide-up",
    slideLeft: "scroll-slide-left",
    slideRight: "scroll-slide-right",
    scale: "scroll-scale",
  }

  return (
    <div
      ref={ref}
      className={`${animationClasses[variant]} ${isInView ? "in-view" : ""} ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

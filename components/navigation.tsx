"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === "/"
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "Technology", href: "/technology" },
    { label: "Applications", href: "/applications" },
    { label: "Why XBeton", href: "/benefits" },
    { label: "Contact", href: "/contact" },
  ]

  return (
    <nav
      className={`fixed top-0 w-full z-50 border-b transition-colors duration-300 ${
        isHome && !scrolled
          ? "bg-transparent border-transparent"
          : "bg-background/80 backdrop-blur-lg border-border/50 shadow-lg shadow-primary/5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group" aria-label="Home">
          <Image src="/image.png" alt="Company logo" width={140} height={40} priority className="h-10 w-auto object-contain" />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-2 text-sm font-medium transition-colors relative group rounded-lg ${
                  isActive
                    ? "text-accent bg-accent/10"
                    : "hover:text-accent hover:bg-accent/5"
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-1 left-4 h-0.5 bg-gradient-to-r from-accent to-secondary transition-all duration-300 rounded-full ${
                    isActive ? "w-[calc(100%-32px)]" : "w-0 group-hover:w-[calc(100%-32px)]"
                  }`}
                ></span>
              </Link>
            )
          })}
        </div>

        <div className="hidden md:flex gap-4">
          <Link
            href="/contact"
            className="bg-gradient-to-r from-accent to-secondary text-accent-foreground px-6 py-2 rounded-lg font-semibold hover:shadow-lg hover:shadow-accent/30 transition-all duration-300 transform hover:scale-105"
          >
            Get Quote
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 hover:bg-card rounded-lg transition duration-300"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-border/50 bg-card/95 backdrop-blur-lg animate-slide-in-down">
          <div className="px-4 py-4 space-y-3">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block text-sm font-medium transition-colors py-2 rounded-lg ${
                    isActive
                      ? "text-accent bg-accent/10"
                      : "hover:text-accent hover:bg-accent/10"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              )
            })}
            <Link
              href="/contact"
              className="block bg-gradient-to-r from-accent to-secondary text-accent-foreground px-4 py-2 rounded-lg font-semibold text-center mt-4"
              onClick={() => setIsOpen(false)}
            >
              Get Quote
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}

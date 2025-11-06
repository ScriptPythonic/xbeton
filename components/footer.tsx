import Link from "next/link"
import Image from "next/image"

export default function Footer() {
  return (
    <footer className="border-t border-border/50 py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-card/10 to-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Image src="/image.png" alt="Company logo" width={150} height={40} className="h-8 w-auto object-contain" />
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Advanced nano-graphene AAC for modern construction.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-bold mb-4 text-foreground">Product</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {[
                { label: "Solutions", href: "/products" },
                { label: "Technology", href: "/technology" },
                { label: "Benefits", href: "/benefits" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-accent transition-colors duration-300">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold mb-4 text-foreground">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {[
                { label: "Applications", href: "/applications" },
                { label: "Contact", href: "/contact" },
                { label: "Email", href: "mailto:shah@Xbeton.us" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="hover:text-accent transition-colors duration-300">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4 text-foreground">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Shah Aryana</li>
              <li>Phone: 727-641-2822</li>
              <li>
                <a href="mailto:shah@Xbeton.us" className="hover:text-accent transition-colors duration-300">
                  shah@Xbeton.us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">© 2025 Beton Holdings LLC. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors duration-300">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-foreground transition-colors duration-300">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

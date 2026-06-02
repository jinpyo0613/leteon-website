"use client"

import { Zap, Shield, Download, Headphones, Gift, Clock } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Instant Access",
    description: "Download and start reading immediately after purchase. No waiting, no shipping.",
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description: "Bank-level encryption protects your purchases and reading data.",
  },
  {
    icon: Download,
    title: "Read Anywhere",
    description: "Access your library on any device. Sync progress across all platforms.",
  },
  {
    icon: Headphones,
    title: "Audiobook Included",
    description: "Many titles include free audiobook versions for on-the-go listening.",
  },
  {
    icon: Gift,
    title: "Gift & Share",
    description: "Send books to friends and family with our seamless gifting feature.",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Our dedicated team is always here to help with any questions.",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">Why Choose Us</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground mt-3 mb-5">
            The Premium <span className="text-gold-gradient">Experience</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            LETEON offers more than just ebooks. We provide a complete reading experience 
            designed for the modern bibliophile.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group glass-card rounded-2xl p-6 lg:p-8 transition-all duration-500 hover:glow"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-serif font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

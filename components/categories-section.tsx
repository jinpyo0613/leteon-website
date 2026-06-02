"use client"

import { BookOpen, Briefcase, Heart, Lightbulb, Rocket, Users } from "lucide-react"

const categories = [
  {
    icon: BookOpen,
    name: "Fiction",
    count: "12,450+",
    color: "from-amber-500/20 to-amber-600/5",
  },
  {
    icon: Briefcase,
    name: "Business",
    count: "8,320+",
    color: "from-blue-500/20 to-blue-600/5",
  },
  {
    icon: Lightbulb,
    name: "Self-Help",
    count: "6,890+",
    color: "from-green-500/20 to-green-600/5",
  },
  {
    icon: Rocket,
    name: "Sci-Fi",
    count: "5,640+",
    color: "from-purple-500/20 to-purple-600/5",
  },
  {
    icon: Heart,
    name: "Romance",
    count: "9,120+",
    color: "from-pink-500/20 to-pink-600/5",
  },
  {
    icon: Users,
    name: "Biography",
    count: "4,780+",
    color: "from-orange-500/20 to-orange-600/5",
  },
]

export function CategoriesSection() {
  return (
    <section id="categories" className="py-20 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">Browse by Genre</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground mt-3 mb-5">
            Explore <span className="text-gold-gradient">Categories</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Find your next favorite read across dozens of carefully curated categories
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
          {categories.map((category, index) => (
            <a
              key={index}
              href="#"
              className="group glass-card rounded-2xl p-6 text-center transition-all duration-500 hover:glow hover:scale-105"
            >
              <div className={`w-14 h-14 mx-auto rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <category.icon className="w-6 h-6 text-foreground" />
              </div>
              <h3 className="font-serif font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                {category.name}
              </h3>
              <p className="text-xs text-muted-foreground">{category.count} titles</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

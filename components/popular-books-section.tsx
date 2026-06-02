"use client"

import { ArrowRight, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { BookCard } from "@/components/book-card"

const popularBooks = [
  {
    title: "The Midnight Library",
    author: "Matt Haig",
    price: 14.99,
    originalPrice: 24.99,
    rating: 4.8,
    reviews: 12453,
    category: "Fiction",
    imageUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop",
    isBestseller: true,
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    price: 16.99,
    rating: 4.9,
    reviews: 45678,
    category: "Self-Help",
    imageUrl: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop",
    isBestseller: true,
  },
  {
    title: "Project Hail Mary",
    author: "Andy Weir",
    price: 12.99,
    originalPrice: 19.99,
    rating: 4.7,
    reviews: 8934,
    category: "Sci-Fi",
    imageUrl: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop",
    isNew: true,
  },
  {
    title: "The Psychology of Money",
    author: "Morgan Housel",
    price: 15.99,
    rating: 4.6,
    reviews: 23456,
    category: "Finance",
    imageUrl: "https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&h=600&fit=crop",
  },
  {
    title: "Dune",
    author: "Frank Herbert",
    price: 11.99,
    originalPrice: 18.99,
    rating: 4.8,
    reviews: 67890,
    category: "Sci-Fi",
    imageUrl: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=600&fit=crop",
    isBestseller: true,
  },
  {
    title: "The Silent Patient",
    author: "Alex Michaelides",
    price: 13.99,
    rating: 4.5,
    reviews: 34567,
    category: "Thriller",
    imageUrl: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=600&fit=crop",
    isNew: true,
  },
]

export function PopularBooksSection() {
  return (
    <section id="popular" className="py-20 lg:py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/30 to-transparent" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium text-primary uppercase tracking-wider">Trending Now</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground">
              Popular <span className="text-gold-gradient">Reads</span>
            </h2>
            <p className="text-muted-foreground mt-3 max-w-xl">
              Discover what readers around the world are enjoying right now
            </p>
          </div>
          <Button variant="ghost" className="text-muted-foreground hover:text-foreground self-start sm:self-auto">
            View All Books
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        {/* Books Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
          {popularBooks.map((book, index) => (
            <BookCard key={index} {...book} />
          ))}
        </div>
      </div>
    </section>
  )
}

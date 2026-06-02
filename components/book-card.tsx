"use client"

import { Heart, ShoppingCart, Star } from "lucide-react"
import { Button } from "@/components/ui/button"

interface BookCardProps {
  title: string
  author: string
  price: number
  originalPrice?: number
  rating: number
  reviews: number
  category: string
  imageUrl: string
  isNew?: boolean
  isBestseller?: boolean
}

export function BookCard({
  title,
  author,
  price,
  originalPrice,
  rating,
  reviews,
  category,
  imageUrl,
  isNew,
  isBestseller,
}: BookCardProps) {
  return (
    <div className="group relative glass-card rounded-2xl overflow-hidden transition-all duration-500 hover:glow">
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60" />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {isNew && (
            <span className="px-3 py-1 text-xs font-medium bg-primary text-primary-foreground rounded-full">
              NEW
            </span>
          )}
          {isBestseller && (
            <span className="px-3 py-1 text-xs font-medium glass rounded-full text-foreground">
              BESTSELLER
            </span>
          )}
        </div>
        
        {/* Wishlist Button */}
        <button 
          className="absolute top-4 right-4 p-2 glass rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-primary/20"
          aria-label="Add to wishlist"
        >
          <Heart className="w-4 h-4 text-foreground" />
        </button>

        {/* Quick Add */}
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <Button 
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            size="sm"
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            Add to Cart
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <span className="text-xs text-primary font-medium uppercase tracking-wider">
          {category}
        </span>
        <h3 className="font-serif text-lg font-semibold text-foreground mt-1 mb-1 line-clamp-1 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground mb-3">by {author}</p>
        
        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${
                  i < Math.floor(rating) 
                    ? "fill-primary text-primary" 
                    : "fill-muted text-muted"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">({reviews})</span>
        </div>
        
        {/* Price */}
        <div className="flex items-baseline gap-2">
          <span className="text-xl font-bold text-foreground">${price.toFixed(2)}</span>
          {originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              ${originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, Star, ShoppingCart, Eye, MapPin } from "lucide-react"

interface ProductCardProps {
  product: {
    id: number
    title: string
    price: number
    originalPrice?: number
    artist: string
    artistAvatar: string
    rating: number
    reviews: number
    image: string
    category: string
    materials: string[]
    location: string
    isHandmade: boolean
    isFavorited: boolean
    description: string
  }
  viewMode?: "grid" | "list"
}

export function ProductCard({ product, viewMode = "grid" }: ProductCardProps) {
  if (viewMode === "list") {
    return (
      <Card className="border-border hover:shadow-lg transition-shadow overflow-hidden">
        <CardContent className="p-6">
          <div className="flex gap-6">
            <div className="w-32 h-32 relative overflow-hidden rounded-lg flex-shrink-0">
              <img
                src={product.image || "/placeholder.svg"}
                alt={product.title}
                className="w-full h-full object-cover"
              />
              {product.isHandmade && (
                <Badge className="absolute top-2 left-2 bg-primary text-primary-foreground text-xs">Handmade</Badge>
              )}
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-semibold text-xl mb-1">{product.title}</h3>
                  <div className="flex items-center gap-2 mb-2">
                    <img
                      src={product.artistAvatar || "/placeholder.svg"}
                      alt={product.artist}
                      className="w-5 h-5 rounded-full"
                    />
                    <span className="text-sm text-muted-foreground">{product.artist}</span>
                  </div>
                </div>
                <Button variant="ghost" size="icon">
                  <Heart className={`h-4 w-4 ${product.isFavorited ? "fill-red-500 text-red-500" : ""}`} />
                </Button>
              </div>

              <p className="text-muted-foreground mb-3">{product.description}</p>

              <div className="flex items-center gap-4 mb-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < Math.floor(product.rating) ? "fill-primary text-primary" : "text-muted-foreground"
                      }`}
                    />
                  ))}
                  <span className="text-sm text-muted-foreground ml-1">
                    {product.rating} ({product.reviews})
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{product.location}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-foreground">${product.price}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4 mr-2" />
                    Quick View
                  </Button>
                  <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-border hover:shadow-lg transition-shadow overflow-hidden group">
      <div className="aspect-square relative overflow-hidden">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
        <div className="absolute top-4 right-4 flex gap-2">
          <Button variant="ghost" size="icon" className="bg-background/80 hover:bg-background">
            <Heart className={`h-4 w-4 ${product.isFavorited ? "fill-red-500 text-red-500" : ""}`} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="bg-background/80 hover:bg-background opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Eye className="h-4 w-4" />
          </Button>
        </div>
        {product.isHandmade && (
          <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">Handmade</Badge>
        )}
        {product.originalPrice && (
          <Badge className="absolute bottom-4 left-4 bg-destructive text-destructive-foreground">Sale</Badge>
        )}
      </div>
      <CardContent className="p-6">
        <div className="flex items-center gap-2 mb-2">
          <img src={product.artistAvatar || "/placeholder.svg"} alt={product.artist} className="w-6 h-6 rounded-full" />
          <span className="text-sm text-muted-foreground">{product.artist}</span>
        </div>
        <h3 className="font-semibold text-lg mb-2 line-clamp-2">{product.title}</h3>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{product.description}</p>

        <div className="flex items-center gap-1 mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < Math.floor(product.rating) ? "fill-primary text-primary" : "text-muted-foreground"
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-muted-foreground">
            {product.rating} ({product.reviews})
          </span>
        </div>

        <div className="flex items-center gap-2 mb-3">
          <MapPin className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">{product.location}</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-foreground">${product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
            )}
          </div>
          <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <ShoppingCart className="h-4 w-4 mr-2" />
            Add to Cart
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

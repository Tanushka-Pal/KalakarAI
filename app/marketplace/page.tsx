"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Heart, Star, Filter, Grid3X3, List, Search, MapPin, ShoppingCart, Eye } from "lucide-react"

const categories = [
  "All Categories",
  "Pottery",
  "Textiles",
  "Jewelry",
  "Wood Crafts",
  "Metal Work",
  "Paper Crafts",
  "Glass Art",
  "Leather Goods",
]

const products = [
  {
    id: 1,
    title: "Handmade Ceramic Bowl Set",
    price: 89.99,
    originalPrice: 120.0,
    artist: "Sarah Chen",
    artistAvatar: "/placeholder.svg?key=artist1",
    rating: 4.9,
    reviews: 127,
    image: "/ceramic-pottery-bowls-handmade.jpg",
    category: "Pottery",
    materials: ["Ceramic", "Glaze"],
    location: "Portland, OR",
    isHandmade: true,
    isFavorited: false,
    description: "Beautiful set of 4 ceramic bowls, perfect for everyday dining",
  },
  {
    id: 2,
    title: "Woven Wool Throw Blanket",
    price: 156.0,
    artist: "Maria Rodriguez",
    artistAvatar: "/placeholder.svg?key=artist2",
    rating: 5.0,
    reviews: 89,
    image: "/handwoven-textile-scarves-colorful.jpg",
    category: "Textiles",
    materials: ["Wool", "Cotton"],
    location: "Santa Fe, NM",
    isHandmade: true,
    isFavorited: true,
    description: "Cozy handwoven blanket with traditional patterns",
  },
  {
    id: 3,
    title: "Reclaimed Wood Coffee Table",
    price: 425.0,
    artist: "David Thompson",
    artistAvatar: "/placeholder.svg?key=artist3",
    rating: 4.8,
    reviews: 56,
    image: "/handcrafted-wooden-furniture-artisan.jpg",
    category: "Wood Crafts",
    materials: ["Reclaimed Oak", "Natural Finish"],
    location: "Asheville, NC",
    isHandmade: true,
    isFavorited: false,
    description: "Rustic coffee table made from reclaimed barn wood",
  },
  {
    id: 4,
    title: "Sterling Silver Ring Collection",
    price: 78.0,
    artist: "Emma Wilson",
    artistAvatar: "/placeholder.svg?key=artist4",
    rating: 4.7,
    reviews: 203,
    image: "/placeholder.svg?key=jewelry1",
    category: "Jewelry",
    materials: ["Sterling Silver", "Natural Stones"],
    location: "Austin, TX",
    isHandmade: true,
    isFavorited: false,
    description: "Elegant sterling silver rings with natural stone accents",
  },
  {
    id: 5,
    title: "Hand-forged Iron Candle Holders",
    price: 95.0,
    artist: "Michael Brown",
    artistAvatar: "/placeholder.svg?key=artist5",
    rating: 4.9,
    reviews: 74,
    image: "/placeholder.svg?key=metalwork1",
    category: "Metal Work",
    materials: ["Iron", "Blacksmith Finish"],
    location: "Denver, CO",
    isHandmade: true,
    isFavorited: true,
    description: "Set of 3 hand-forged candle holders with rustic charm",
  },
  {
    id: 6,
    title: "Handbound Leather Journal",
    price: 65.0,
    artist: "Lisa Park",
    artistAvatar: "/placeholder.svg?key=artist6",
    rating: 4.8,
    reviews: 145,
    image: "/placeholder.svg?key=leather1",
    category: "Leather Goods",
    materials: ["Full Grain Leather", "Handmade Paper"],
    location: "Seattle, WA",
    isHandmade: true,
    isFavorited: false,
    description: "Beautiful leather-bound journal with handmade paper",
  },
]

export default function MarketplacePage() {
  const [selectedCategory, setSelectedCategory] = useState("All Categories")
  const [priceRange, setPriceRange] = useState([0, 500])
  const [searchQuery, setSearchQuery] = useState("")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [sortBy, setSortBy] = useState("featured")

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === "All Categories" || product.category === selectedCategory
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1]
    const matchesSearch =
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.artist.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesPrice && matchesSearch
  })

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Handmade Marketplace</h1>
          <p className="text-lg text-muted-foreground">
            Discover unique, handcrafted products from talented artisans around the world
          </p>
        </div>

        {/* Search and Filters Bar */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              type="search"
              placeholder="Search products, artists, or materials..."
              className="pl-10 bg-card border-border"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Category Filter */}
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full lg:w-48 bg-card border-border">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Mobile Filter Sheet */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="lg:hidden bg-transparent">
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80">
              <SheetHeader>
                <SheetTitle>Filters</SheetTitle>
                <SheetDescription>Refine your search to find the perfect handmade items</SheetDescription>
              </SheetHeader>
              <div className="py-6 space-y-6">
                {/* Price Range */}
                <div>
                  <Label className="text-sm font-medium mb-3 block">Price Range</Label>
                  <Slider value={priceRange} onValueChange={setPriceRange} max={500} step={10} className="mb-2" />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}</span>
                  </div>
                </div>

                {/* Materials */}
                <div>
                  <Label className="text-sm font-medium mb-3 block">Materials</Label>
                  <div className="space-y-2">
                    {["Ceramic", "Wood", "Metal", "Fabric", "Glass", "Leather"].map((material) => (
                      <div key={material} className="flex items-center space-x-2">
                        <Checkbox id={material} />
                        <Label htmlFor={material} className="text-sm">
                          {material}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>

          {/* Sort */}
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-full lg:w-40 bg-card border-border">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="featured">Featured</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="rating">Highest Rated</SelectItem>
              <SelectItem value="newest">Newest</SelectItem>
            </SelectContent>
          </Select>

          {/* View Mode */}
          <div className="flex border border-border rounded-md bg-card">
            <Button
              variant={viewMode === "grid" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("grid")}
              className="rounded-r-none"
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("list")}
              className="rounded-l-none"
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block w-64 space-y-6">
            <Card className="border-border">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Price Range</h3>
                <Slider value={priceRange} onValueChange={setPriceRange} max={500} step={10} className="mb-2" />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>${priceRange[0]}</span>
                  <span>${priceRange[1]}</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Materials</h3>
                <div className="space-y-3">
                  {["Ceramic", "Wood", "Metal", "Fabric", "Glass", "Leather"].map((material) => (
                    <div key={material} className="flex items-center space-x-2">
                      <Checkbox id={`desktop-${material}`} />
                      <Label htmlFor={`desktop-${material}`} className="text-sm">
                        {material}
                      </Label>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Location</h3>
                <div className="space-y-3">
                  {["United States", "Canada", "Europe", "Asia", "Australia"].map((location) => (
                    <div key={location} className="flex items-center space-x-2">
                      <Checkbox id={`location-${location}`} />
                      <Label htmlFor={`location-${location}`} className="text-sm">
                        {location}
                      </Label>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </aside>

          {/* Products Grid/List */}
          <main className="flex-1">
            <div className="mb-6 flex justify-between items-center">
              <p className="text-muted-foreground">
                Showing {filteredProducts.length} of {products.length} products
              </p>
            </div>

            {viewMode === "grid" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <Card
                    key={product.id}
                    className="border-border hover:shadow-lg transition-shadow overflow-hidden group"
                  >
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
                        <Badge className="absolute bottom-4 left-4 bg-destructive text-destructive-foreground">
                          Sale
                        </Badge>
                      )}
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-2 mb-2">
                        <img
                          src={product.artistAvatar || "/placeholder.svg"}
                          alt={product.artist}
                          className="w-6 h-6 rounded-full"
                        />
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
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredProducts.map((product) => (
                  <Card key={product.id} className="border-border hover:shadow-lg transition-shadow overflow-hidden">
                    <CardContent className="p-6">
                      <div className="flex gap-6">
                        <div className="w-32 h-32 relative overflow-hidden rounded-lg flex-shrink-0">
                          <img
                            src={product.image || "/placeholder.svg"}
                            alt={product.title}
                            className="w-full h-full object-cover"
                          />
                          {product.isHandmade && (
                            <Badge className="absolute top-2 left-2 bg-primary text-primary-foreground text-xs">
                              Handmade
                            </Badge>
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
                                    i < Math.floor(product.rating)
                                      ? "fill-primary text-primary"
                                      : "text-muted-foreground"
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
                                <span className="text-sm text-muted-foreground line-through">
                                  ${product.originalPrice}
                                </span>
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
                ))}
              </div>
            )}

            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg mb-4">No products found matching your criteria</p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSelectedCategory("All Categories")
                    setPriceRange([0, 500])
                    setSearchQuery("")
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </main>
        </div>
      </div>

      <Footer />
    </div>
  )
}

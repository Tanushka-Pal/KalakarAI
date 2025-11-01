import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import {
  ArrowRight,
  Palette,
  TrendingUp,
  Users,
  Sparkles,
  Instagram,
  Facebook,
  Star,
  Heart,
  ShoppingBag,
  Zap,
} from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-card to-muted">
        <div className="absolute inset-0 bg-[url('/handcraft-pottery-workspace-with-warm-lighting.jpg')] bg-cover bg-center opacity-10" />
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-secondary/20 text-secondary-foreground border-secondary/30">
              Join 10,000+ Artisans Building Their Brands
            </Badge>
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 text-balance">
              Craft Your Success Story
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-pretty leading-relaxed">
              Sell handmade products + AI-powered social media management. Turn your passion into profit with
              intelligent tools that grow your brand.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg">
                Start Selling Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="px-8 py-6 text-lg border-primary text-primary hover:bg-primary/10 bg-transparent"
              >
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              From product listings to social media automation, we've got your creative business covered.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <ShoppingBag className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Product Marketplace</h3>
                <p className="text-muted-foreground text-sm">
                  Beautiful product listings with high-quality images and detailed descriptions
                </p>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">AI Hashtag Magic</h3>
                <p className="text-muted-foreground text-sm">
                  Generate trending hashtags and captions that boost your social media reach
                </p>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Multi-Platform Posting</h3>
                <p className="text-muted-foreground text-sm">
                  Schedule and post to Instagram, Facebook, Pinterest, and TikTok simultaneously
                </p>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Smart Analytics</h3>
                <p className="text-muted-foreground text-sm">
                  Track sales, engagement, and growth with detailed insights and recommendations
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Artist Spotlight */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Featured Artisans</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Discover amazing creators and their handcrafted masterpieces
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Artist 1 */}
            <Card className="border-border hover:shadow-lg transition-shadow overflow-hidden">
              <div className="aspect-square bg-gradient-to-br from-secondary/20 to-primary/20 relative">
                <img
                  src="/ceramic-pottery-bowls-handmade.jpg"
                  alt="Ceramic pottery collection"
                  className="w-full h-full object-cover"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-4 right-4 bg-background/80 hover:bg-background"
                >
                  <Heart className="h-4 w-4" />
                </Button>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Palette className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Sarah Chen</h3>
                    <p className="text-sm text-muted-foreground">Ceramic Artist</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  "Kalakar AI helped me grow my Instagram from 500 to 15K followers in just 6 months!"
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <Badge variant="secondary">Pottery</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Artist 2 */}
            <Card className="border-border hover:shadow-lg transition-shadow overflow-hidden">
              <div className="aspect-square bg-gradient-to-br from-accent/20 to-secondary/20 relative">
                <img
                  src="/handwoven-textile-scarves-colorful.jpg"
                  alt="Handwoven textile collection"
                  className="w-full h-full object-cover"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-4 right-4 bg-background/80 hover:bg-background"
                >
                  <Heart className="h-4 w-4" />
                </Button>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center">
                    <Users className="h-5 w-5 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Maria Rodriguez</h3>
                    <p className="text-sm text-muted-foreground">Textile Designer</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  "The AI hashtag suggestions increased my engagement by 300%. Amazing results!"
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <Badge variant="secondary">Textiles</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Artist 3 */}
            <Card className="border-border hover:shadow-lg transition-shadow overflow-hidden">
              <div className="aspect-square bg-gradient-to-br from-primary/20 to-accent/20 relative">
                <img
                  src="/handcrafted-wooden-furniture-artisan.jpg"
                  alt="Handcrafted wooden furniture"
                  className="w-full h-full object-cover"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-4 right-4 bg-background/80 hover:bg-background"
                >
                  <Heart className="h-4 w-4" />
                </Button>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                    <TrendingUp className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold">David Thompson</h3>
                    <p className="text-sm text-muted-foreground">Woodworker</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  "My monthly revenue doubled after joining Kalakar AI. The analytics are incredible!"
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <Badge variant="secondary">Wood Crafts</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">10K+</div>
              <div className="text-muted-foreground">Active Artisans</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-secondary mb-2">2M+</div>
              <div className="text-muted-foreground">Products Sold</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">50M+</div>
              <div className="text-muted-foreground">Social Impressions</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">95%</div>
              <div className="text-muted-foreground">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media Integration */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
              Grow Your Social Media Presence
            </h2>
            <p className="text-xl text-muted-foreground mb-12 text-pretty">
              Our AI-powered tools help you create engaging content and reach more customers across all platforms
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl flex items-center justify-center mb-4">
                  <Instagram className="h-8 w-8 text-white" />
                </div>
                <span className="font-semibold">Instagram</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-4">
                  <Facebook className="h-8 w-8 text-white" />
                </div>
                <span className="font-semibold">Facebook</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center mb-4">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <div className="w-4 h-4 bg-red-600 rounded-full"></div>
                  </div>
                </div>
                <span className="font-semibold">Pinterest</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center mb-4">
                  <div className="text-white font-bold text-lg">TT</div>
                </div>
                <span className="font-semibold">TikTok</span>
              </div>
            </div>

            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg">
              Start Your Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
            Ready to Transform Your Craft Business?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
            Join thousands of artisans who are already growing their businesses with Kalakar AI's powerful tools.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg">
              Get Started Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="px-8 py-6 text-lg border-primary text-primary hover:bg-primary/10 bg-transparent"
            >
              Schedule a Demo
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

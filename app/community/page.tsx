"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ErrorBoundary } from "@/components/error-boundary"
import { LoadingSpinner } from "@/components/loading-spinner"
import {
  Users,
  MessageSquare,
  Heart,
  Share2,
  BookOpen,
  Award,
  Plus,
  Search,
  Clock,
  Eye,
  Star,
  Play,
  MapPin,
  Palette,
  Lightbulb,
  HelpCircle,
  TrendingUp,
  SortDesc,
} from "lucide-react"

const forumCategories = [
  { id: "general", name: "General Discussion", icon: MessageSquare, count: 234 },
  { id: "pottery", name: "Pottery & Ceramics", icon: Palette, count: 156 },
  { id: "textiles", name: "Textiles & Weaving", icon: Users, count: 89 },
  { id: "jewelry", name: "Jewelry Making", icon: Star, count: 67 },
  { id: "woodwork", name: "Woodworking", icon: Award, count: 45 },
  { id: "tips", name: "Tips & Techniques", icon: Lightbulb, count: 178 },
  { id: "business", name: "Business Advice", icon: TrendingUp, count: 92 },
  { id: "help", name: "Help & Support", icon: HelpCircle, count: 34 },
]

const forumPosts = [
  {
    id: 1,
    title: "Best glazing techniques for beginners?",
    author: "Sarah Chen",
    avatar: "/placeholder.svg?key=user1",
    category: "Pottery & Ceramics",
    replies: 23,
    views: 456,
    lastActivity: "2 hours ago",
    isSticky: false,
    hasAnswer: true,
  },
  {
    id: 2,
    title: "How to price handmade jewelry effectively",
    author: "Emma Wilson",
    avatar: "/placeholder.svg?key=user2",
    category: "Business Advice",
    replies: 18,
    views: 234,
    lastActivity: "4 hours ago",
    isSticky: true,
    hasAnswer: false,
  },
  {
    id: 3,
    title: "Sustainable materials for textile projects",
    author: "Maria Rodriguez",
    avatar: "/placeholder.svg?key=user3",
    category: "Textiles & Weaving",
    replies: 31,
    views: 567,
    lastActivity: "6 hours ago",
    isSticky: false,
    hasAnswer: true,
  },
]

const successStories = [
  {
    id: 1,
    title: "From Hobby to $50K/Year Business",
    author: "David Thompson",
    avatar: "/placeholder.svg?key=success1",
    image: "/handcrafted-wooden-furniture-artisan.jpg",
    excerpt: "How I turned my weekend woodworking hobby into a thriving business using Kalakar AI's tools...",
    readTime: "5 min read",
    likes: 234,
    category: "Business Success",
  },
  {
    id: 2,
    title: "Growing Instagram from 100 to 15K Followers",
    author: "Lisa Park",
    avatar: "/placeholder.svg?key=success2",
    image: "/ceramic-pottery-bowls-handmade.jpg",
    excerpt: "The AI hashtag suggestions and content scheduling completely transformed my social media presence...",
    readTime: "3 min read",
    likes: 189,
    category: "Social Media",
  },
  {
    id: 3,
    title: "Building a Sustainable Craft Business",
    author: "Michael Brown",
    avatar: "/placeholder.svg?key=success3",
    image: "/handwoven-textile-scarves-colorful.jpg",
    excerpt: "My journey to creating eco-friendly products while maintaining profitability and growth...",
    readTime: "7 min read",
    likes: 156,
    category: "Sustainability",
  },
]

const tutorials = [
  {
    id: 1,
    title: "Pottery Wheel Basics: Your First Bowl",
    instructor: "Sarah Chen",
    avatar: "/placeholder.svg?key=instructor1",
    price: 29.99,
    duration: "2.5 hours",
    students: 1234,
    rating: 4.9,
    level: "Beginner",
    image: "/ceramic-pottery-bowls-handmade.jpg",
  },
  {
    id: 2,
    title: "Advanced Weaving Patterns",
    instructor: "Maria Rodriguez",
    avatar: "/placeholder.svg?key=instructor2",
    price: 49.99,
    duration: "4 hours",
    students: 567,
    rating: 4.8,
    level: "Advanced",
    image: "/handwoven-textile-scarves-colorful.jpg",
  },
  {
    id: 3,
    title: "Jewelry Photography for Social Media",
    instructor: "Emma Wilson",
    avatar: "/placeholder.svg?key=instructor3",
    price: 19.99,
    duration: "1.5 hours",
    students: 890,
    rating: 4.7,
    level: "Intermediate",
    image: "/placeholder.svg?key=jewelry-photo",
  },
]

const featuredArtists = [
  {
    id: 1,
    name: "Sarah Chen",
    avatar: "/placeholder.svg?key=featured1",
    specialty: "Ceramic Artist",
    followers: 15420,
    location: "Portland, OR",
    featured: true,
    bio: "Creating functional pottery that brings joy to everyday moments",
    achievements: ["Featured Artist 2024", "Best Seller", "Community Leader"],
  },
  {
    id: 2,
    name: "David Thompson",
    avatar: "/placeholder.svg?key=featured2",
    specialty: "Woodworker",
    followers: 8930,
    location: "Asheville, NC",
    featured: true,
    bio: "Crafting sustainable furniture from reclaimed materials",
    achievements: ["Eco-Friendly Award", "Top Rated", "Mentor"],
  },
  {
    id: 3,
    name: "Maria Rodriguez",
    avatar: "/placeholder.svg?key=featured3",
    specialty: "Textile Designer",
    followers: 12100,
    location: "Santa Fe, NM",
    featured: true,
    bio: "Weaving traditional patterns with modern techniques",
    achievements: ["Cultural Heritage Award", "Rising Star", "Workshop Leader"],
  },
]

export default function CommunityPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [sortBy, setSortBy] = useState("recent")

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-background">
        <Header />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground text-balance">
                    Community Hub
                  </h1>
                  <p className="text-lg text-muted-foreground text-pretty">
                    Connect, learn, and grow with fellow artisans
                  </p>
                </div>
              </div>
              <div className="flex gap-6 text-center md:ml-auto">
                <div>
                  <div className="text-2xl font-bold text-primary">12.4K</div>
                  <div className="text-sm text-muted-foreground">Members</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-secondary">1.2K</div>
                  <div className="text-sm text-muted-foreground">Online</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-accent">45.6K</div>
                  <div className="text-sm text-muted-foreground">Posts</div>
                </div>
              </div>
            </div>
          </div>

          <Tabs defaultValue="forum" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 lg:w-auto lg:grid-cols-4">
              <TabsTrigger value="forum" className="text-sm">
                Forum
              </TabsTrigger>
              <TabsTrigger value="stories" className="text-sm">
                Success Stories
              </TabsTrigger>
              <TabsTrigger value="tutorials" className="text-sm">
                Tutorials
              </TabsTrigger>
              <TabsTrigger value="artists" className="text-sm">
                Featured Artists
              </TabsTrigger>
            </TabsList>

            <TabsContent value="forum" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Forum Categories Sidebar */}
                <div className="lg:col-span-1 space-y-6">
                  <Card className="border-border">
                    <CardHeader>
                      <CardTitle className="text-lg">Categories</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {forumCategories.map((category) => {
                        const Icon = category.icon
                        return (
                          <button
                            key={category.id}
                            className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-muted cursor-pointer transition-colors text-left"
                            onClick={() => setSelectedCategory(category.id)}
                          >
                            <div className="flex items-center gap-3">
                              <Icon className="h-4 w-4 text-muted-foreground" />
                              <span className="text-sm font-medium">{category.name}</span>
                            </div>
                            <Badge variant="secondary" className="text-xs">
                              {category.count}
                            </Badge>
                          </button>
                        )
                      })}
                    </CardContent>
                  </Card>

                  <Card className="border-border">
                    <CardHeader>
                      <CardTitle className="text-lg">Community Stats</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Total Members</span>
                        <span className="font-semibold">12,456</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Active Today</span>
                        <span className="font-semibold">1,234</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Total Posts</span>
                        <span className="font-semibold">45,678</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Solved Questions</span>
                        <span className="font-semibold">8,901</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Forum Posts */}
                <div className="lg:col-span-3 space-y-6">
                  {/* Search and Actions */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1 relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        type="search"
                        placeholder="Search discussions..."
                        className="pl-10 bg-card border-border"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                    <div className="flex gap-2">
                      <Select value={sortBy} onValueChange={setSortBy}>
                        <SelectTrigger className="w-32 bg-card border-border">
                          <SortDesc className="h-4 w-4 mr-2" />
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="recent">Recent</SelectItem>
                          <SelectItem value="popular">Popular</SelectItem>
                          <SelectItem value="answered">Answered</SelectItem>
                          <SelectItem value="unanswered">Unanswered</SelectItem>
                        </SelectContent>
                      </Select>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                            <Plus className="h-4 w-4 mr-2" />
                            <span className="hidden sm:inline">New Discussion</span>
                            <span className="sm:hidden">New</span>
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-md">
                          <DialogHeader>
                            <DialogTitle>Start a New Discussion</DialogTitle>
                            <DialogDescription>
                              Share your question or start a conversation with the community
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div>
                              <Label htmlFor="title">Title</Label>
                              <Input
                                id="title"
                                placeholder="What's your question or topic?"
                                className="mt-2 bg-card border-border"
                              />
                            </div>
                            <div>
                              <Label htmlFor="category">Category</Label>
                              <Select>
                                <SelectTrigger className="mt-2 bg-card border-border">
                                  <SelectValue placeholder="Select a category" />
                                </SelectTrigger>
                                <SelectContent>
                                  {forumCategories.map((category) => (
                                    <SelectItem key={category.id} value={category.id}>
                                      {category.name}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <Label htmlFor="content">Content</Label>
                              <Textarea
                                id="content"
                                placeholder="Describe your question or share your thoughts..."
                                className="mt-2 bg-card border-border"
                                rows={4}
                              />
                            </div>
                            <Button
                              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                              onClick={() => setIsLoading(true)}
                            >
                              {isLoading ? (
                                <>
                                  <LoadingSpinner size="sm" className="mr-2" />
                                  Posting...
                                </>
                              ) : (
                                "Post Discussion"
                              )}
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>

                  {/* Forum Posts List */}
                  <div className="space-y-4">
                    {forumPosts.map((post) => (
                      <Card key={post.id} className="border-border hover:shadow-md transition-shadow">
                        <CardContent className="p-4 sm:p-6">
                          <div className="flex gap-3 sm:gap-4">
                            <Avatar className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0">
                              <AvatarImage src={post.avatar || "/placeholder.svg"} />
                              <AvatarFallback>
                                {post.author
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-2">
                                <div className="flex-1">
                                  <div className="flex flex-wrap items-center gap-2 mb-1">
                                    {post.isSticky && (
                                      <Badge className="bg-primary text-primary-foreground text-xs">Pinned</Badge>
                                    )}
                                    {post.hasAnswer && (
                                      <Badge className="bg-green-100 text-green-800 text-xs">Solved</Badge>
                                    )}
                                  </div>
                                  <h3 className="font-semibold text-base sm:text-lg hover:text-primary cursor-pointer line-clamp-2">
                                    {post.title}
                                  </h3>
                                  <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-sm text-muted-foreground mt-1">
                                    <span>by {post.author}</span>
                                    <Badge variant="outline" className="text-xs">
                                      {post.category}
                                    </Badge>
                                  </div>
                                </div>
                              </div>
                              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-4 gap-3">
                                <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-sm text-muted-foreground">
                                  <div className="flex items-center gap-1">
                                    <MessageSquare className="h-4 w-4" />
                                    <span>{post.replies}</span>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Eye className="h-4 w-4" />
                                    <span>{post.views}</span>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Clock className="h-4 w-4" />
                                    <span>{post.lastActivity}</span>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Button variant="ghost" size="sm">
                                    <Heart className="h-4 w-4" />
                                  </Button>
                                  <Button variant="ghost" size="sm">
                                    <Share2 className="h-4 w-4" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <div className="flex justify-center">
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" disabled>
                        Previous
                      </Button>
                      <Button variant="outline" size="sm" className="bg-primary text-primary-foreground">
                        1
                      </Button>
                      <Button variant="outline" size="sm">
                        2
                      </Button>
                      <Button variant="outline" size="sm">
                        3
                      </Button>
                      <Button variant="outline" size="sm">
                        Next
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="stories" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {successStories.map((story) => (
                  <Card key={story.id} className="border-border hover:shadow-lg transition-shadow overflow-hidden">
                    <div className="aspect-video relative overflow-hidden">
                      <img
                        src={story.image || "/placeholder.svg"}
                        alt={story.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                        {story.category}
                      </Badge>
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={story.avatar || "/placeholder.svg"} />
                          <AvatarFallback>
                            {story.author
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-sm">{story.author}</p>
                          <p className="text-xs text-muted-foreground">{story.readTime}</p>
                        </div>
                      </div>
                      <h3 className="font-serif text-xl font-bold mb-3 line-clamp-2 text-balance">{story.title}</h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-3 text-pretty">{story.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <Heart className="h-4 w-4 text-red-500" />
                          <span className="text-sm text-muted-foreground">{story.likes}</span>
                        </div>
                        <Button variant="outline" size="sm" className="bg-transparent">
                          <BookOpen className="h-4 w-4 mr-2" />
                          Read Story
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="tutorials" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tutorials.map((tutorial) => (
                  <Card key={tutorial.id} className="border-border hover:shadow-lg transition-shadow overflow-hidden">
                    <div className="aspect-video relative overflow-hidden">
                      <img
                        src={tutorial.image || "/placeholder.svg"}
                        alt={tutorial.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                        <Button size="lg" className="bg-white/90 hover:bg-white text-black">
                          <Play className="h-6 w-6 mr-2" />
                          Preview
                        </Button>
                      </div>
                      <Badge className="absolute top-4 left-4 bg-background/90 text-foreground">{tutorial.level}</Badge>
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={tutorial.avatar || "/placeholder.svg"} />
                          <AvatarFallback>
                            {tutorial.instructor
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-sm">{tutorial.instructor}</p>
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-primary text-primary" />
                            <span className="text-xs text-muted-foreground">{tutorial.rating}</span>
                          </div>
                        </div>
                      </div>
                      <h3 className="font-semibold text-lg mb-3 line-clamp-2 text-balance">{tutorial.title}</h3>
                      <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                        <span>{tutorial.duration}</span>
                        <span>{tutorial.students} students</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-primary">${tutorial.price}</span>
                        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Enroll Now</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="artists" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredArtists.map((artist) => (
                  <Card key={artist.id} className="border-border hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="text-center mb-6">
                        <Avatar className="w-20 h-20 mx-auto mb-4">
                          <AvatarImage src={artist.avatar || "/placeholder.svg"} />
                          <AvatarFallback className="text-lg">
                            {artist.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <h3 className="font-serif text-xl font-bold mb-1 text-balance">{artist.name}</h3>
                        <p className="text-muted-foreground mb-2">{artist.specialty}</p>
                        <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground mb-3">
                          <MapPin className="h-4 w-4" />
                          <span>{artist.location}</span>
                        </div>
                        <Badge className="bg-primary text-primary-foreground mb-4">Featured Artist</Badge>
                      </div>

                      <p className="text-sm text-muted-foreground text-center mb-4 text-pretty">{artist.bio}</p>

                      <div className="flex flex-wrap gap-2 justify-center mb-4">
                        {artist.achievements.map((achievement, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            <Award className="h-3 w-3 mr-1" />
                            {achievement}
                          </Badge>
                        ))}
                      </div>

                      <div className="grid grid-cols-3 gap-4 mb-4 text-center">
                        <div>
                          <p className="font-bold text-lg">{artist.followers.toLocaleString()}</p>
                          <p className="text-xs text-muted-foreground">Followers</p>
                        </div>
                        <div>
                          <p className="font-bold text-lg">4.9</p>
                          <p className="text-xs text-muted-foreground">Rating</p>
                        </div>
                        <div>
                          <p className="font-bold text-lg">156</p>
                          <p className="text-xs text-muted-foreground">Products</p>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button variant="outline" className="flex-1 bg-transparent">
                          View Profile
                        </Button>
                        <Button className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">
                          Follow
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <Footer />
      </div>
    </ErrorBoundary>
  )
}

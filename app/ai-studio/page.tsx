"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Upload,
  Sparkles,
  Instagram,
  Facebook,
  Calendar,
  Hash,
  Wand2,
  Copy,
  Download,
  Eye,
  Clock,
  TrendingUp,
  Target,
  Zap,
  ImageIcon,
  MessageSquare,
  Send,
  RefreshCw,
} from "lucide-react"

const platforms = [
  { id: "instagram", name: "Instagram", icon: Instagram, color: "text-pink-600" },
  { id: "facebook", name: "Facebook", icon: Facebook, color: "text-blue-600" },
  { id: "pinterest", name: "Pinterest", icon: Target, color: "text-red-600" },
  { id: "tiktok", name: "TikTok", icon: MessageSquare, color: "text-black" },
]

const toneOptions = [
  { value: "professional", label: "Professional" },
  { value: "casual", label: "Casual" },
  { value: "storytelling", label: "Storytelling" },
  { value: "inspirational", label: "Inspirational" },
  { value: "educational", label: "Educational" },
]

const hashtagSuggestions = [
  { tag: "#HandmadeWithLove", trend: "trending", engagement: "High" },
  { tag: "#ArtisanMade", trend: "stable", engagement: "High" },
  { tag: "#CeramicArt", trend: "trending", engagement: "Medium" },
  { tag: "#PotteryLife", trend: "growing", engagement: "Medium" },
  { tag: "#HandcraftedGoods", trend: "stable", engagement: "High" },
  { tag: "#SmallBusiness", trend: "trending", engagement: "High" },
  { tag: "#SupportLocal", trend: "stable", engagement: "Medium" },
  { tag: "#UniqueDesign", trend: "growing", engagement: "Medium" },
  { tag: "#CreativeProcess", trend: "trending", engagement: "High" },
  { tag: "#MadeByHand", trend: "stable", engagement: "High" },
]

const scheduledPosts = [
  {
    id: 1,
    image: "/ceramic-pottery-bowls-handmade.jpg",
    caption: "Just finished this beautiful set of ceramic bowls! Each one is unique...",
    platforms: ["instagram", "facebook"],
    scheduledFor: "2024-01-20 14:30",
    status: "scheduled",
  },
  {
    id: 2,
    image: "/handwoven-textile-scarves-colorful.jpg",
    caption: "The art of weaving brings me so much joy. Here's my latest creation...",
    platforms: ["instagram", "pinterest"],
    scheduledFor: "2024-01-21 16:00",
    status: "scheduled",
  },
]

export default function AIStudioPage() {
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(["instagram"])
  const [selectedTone, setSelectedTone] = useState("professional")
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [generatedCaption, setGeneratedCaption] = useState("")
  const [selectedHashtags, setSelectedHashtags] = useState<string[]>([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [productDescription, setProductDescription] = useState("")

  const handlePlatformToggle = (platformId: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platformId) ? prev.filter((id) => id !== platformId) : [...prev, platformId],
    )
  }

  const handleHashtagToggle = (hashtag: string) => {
    setSelectedHashtags((prev) => (prev.includes(hashtag) ? prev.filter((tag) => tag !== hashtag) : [...prev, hashtag]))
  }

  const generateContent = async () => {
    setIsGenerating(true)
    // Simulate AI generation
    setTimeout(() => {
      setGeneratedCaption(
        "✨ Just finished this stunning ceramic bowl set! Each piece is lovingly handcrafted with attention to every detail. The warm earth tones and smooth finish make these perfect for your daily dining rituals. There's something magical about creating functional art that brings joy to everyday moments. 🏺\n\nWhat's your favorite handmade piece in your home? I'd love to hear about it in the comments! 💕",
      )
      setSelectedHashtags(["#HandmadeWithLove", "#CeramicArt", "#ArtisanMade", "#PotteryLife", "#SmallBusiness"])
      setIsGenerating(false)
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Sparkles className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground">AI Content Studio</h1>
              <p className="text-lg text-muted-foreground">
                Create engaging social media content with AI-powered tools
              </p>
            </div>
          </div>
        </div>

        <Tabs defaultValue="create" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:grid-cols-3">
            <TabsTrigger value="create">Create Content</TabsTrigger>
            <TabsTrigger value="schedule">Schedule Posts</TabsTrigger>
            <TabsTrigger value="analytics">Performance</TabsTrigger>
          </TabsList>

          <TabsContent value="create" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Content Creation Form */}
              <div className="lg:col-span-2 space-y-6">
                {/* Image Upload */}
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <ImageIcon className="h-5 w-5" />
                      Upload Product Image
                    </CardTitle>
                    <CardDescription>Upload your product photo to generate AI-powered content</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                      {uploadedImage ? (
                        <div className="space-y-4">
                          <img
                            src={uploadedImage || "/placeholder.svg"}
                            alt="Uploaded product"
                            className="max-w-full h-48 object-cover rounded-lg mx-auto"
                          />
                          <Button variant="outline" onClick={() => setUploadedImage(null)}>
                            Change Image
                          </Button>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <Upload className="h-12 w-12 text-muted-foreground mx-auto" />
                          <div>
                            <p className="text-lg font-medium">Drop your image here</p>
                            <p className="text-muted-foreground">or click to browse</p>
                          </div>
                          <Button
                            onClick={() => setUploadedImage("/ceramic-pottery-bowls-handmade.jpg")}
                            className="bg-primary hover:bg-primary/90 text-primary-foreground"
                          >
                            Choose File
                          </Button>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Product Description */}
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle>Product Details</CardTitle>
                    <CardDescription>Tell us about your product to generate better content</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="product-description">Product Description</Label>
                      <Textarea
                        id="product-description"
                        placeholder="Describe your handmade product, materials used, inspiration, etc."
                        value={productDescription}
                        onChange={(e) => setProductDescription(e.target.value)}
                        className="mt-2 bg-card border-border"
                        rows={4}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="category">Category</Label>
                        <Select>
                          <SelectTrigger className="mt-2 bg-card border-border">
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pottery">Pottery</SelectItem>
                            <SelectItem value="textiles">Textiles</SelectItem>
                            <SelectItem value="jewelry">Jewelry</SelectItem>
                            <SelectItem value="woodcraft">Wood Crafts</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="tone">Content Tone</Label>
                        <Select value={selectedTone} onValueChange={setSelectedTone}>
                          <SelectTrigger className="mt-2 bg-card border-border">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {toneOptions.map((tone) => (
                              <SelectItem key={tone.value} value={tone.value}>
                                {tone.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Platform Selection */}
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle>Select Platforms</CardTitle>
                    <CardDescription>Choose where you want to share your content</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {platforms.map((platform) => {
                        const Icon = platform.icon
                        const isSelected = selectedPlatforms.includes(platform.id)
                        return (
                          <div
                            key={platform.id}
                            className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                              isSelected ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                            }`}
                            onClick={() => handlePlatformToggle(platform.id)}
                          >
                            <div className="flex flex-col items-center space-y-2">
                              <Icon className={`h-8 w-8 ${platform.color}`} />
                              <span className="text-sm font-medium">{platform.name}</span>
                              {isSelected && <Badge className="bg-primary text-primary-foreground">Selected</Badge>}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </CardContent>
                </Card>

                {/* Generate Button */}
                <Button
                  onClick={generateContent}
                  disabled={isGenerating || !uploadedImage}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-lg"
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="h-5 w-5 mr-2 animate-spin" />
                      Generating Content...
                    </>
                  ) : (
                    <>
                      <Wand2 className="h-5 w-5 mr-2" />
                      Generate AI Content
                    </>
                  )}
                </Button>
              </div>

              {/* AI Insights Sidebar */}
              <div className="space-y-6">
                <Card className="border-border bg-gradient-to-br from-primary/5 to-secondary/5">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="h-5 w-5 text-primary" />
                      AI Insights
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="bg-background/50 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <Clock className="h-4 w-4 text-secondary" />
                        <span className="font-semibold text-sm">Best Time</span>
                      </div>
                      <p className="text-sm text-muted-foreground">Post at 2:30 PM for 25% higher engagement</p>
                    </div>
                    <div className="bg-background/50 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <TrendingUp className="h-4 w-4 text-accent" />
                        <span className="font-semibold text-sm">Trending</span>
                      </div>
                      <p className="text-sm text-muted-foreground">#HandmadeWithLove is trending in your niche</p>
                    </div>
                    <div className="bg-background/50 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <Target className="h-4 w-4 text-primary" />
                        <span className="font-semibold text-sm">Tip</span>
                      </div>
                      <p className="text-sm text-muted-foreground">Add process shots for 40% more engagement</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border">
                  <CardHeader>
                    <CardTitle>Performance Prediction</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Expected Reach</span>
                        <span className="font-semibold">2.4K - 3.1K</span>
                      </div>
                      <Progress value={75} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Engagement Rate</span>
                        <span className="font-semibold">4.2% - 6.8%</span>
                      </div>
                      <Progress value={60} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Conversion Potential</span>
                        <span className="font-semibold">High</span>
                      </div>
                      <Progress value={85} className="h-2" />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Generated Content */}
            {generatedCaption && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MessageSquare className="h-5 w-5" />
                      Generated Caption
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Textarea
                      value={generatedCaption}
                      onChange={(e) => setGeneratedCaption(e.target.value)}
                      className="min-h-32 bg-card border-border"
                      rows={6}
                    />
                    <div className="flex gap-2 mt-4">
                      <Button variant="outline" size="sm">
                        <Copy className="h-4 w-4 mr-2" />
                        Copy
                      </Button>
                      <Button variant="outline" size="sm">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Regenerate
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Hash className="h-5 w-5" />
                      Smart Hashtags
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 max-h-64 overflow-y-auto">
                      {hashtagSuggestions.map((hashtag, index) => (
                        <div
                          key={index}
                          className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-colors ${
                            selectedHashtags.includes(hashtag.tag)
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/50"
                          }`}
                          onClick={() => handleHashtagToggle(hashtag.tag)}
                        >
                          <div className="flex items-center gap-3">
                            <Checkbox checked={selectedHashtags.includes(hashtag.tag)} onChange={() => {}} />
                            <span className="font-medium">{hashtag.tag}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant={hashtag.trend === "trending" ? "default" : "secondary"} className="text-xs">
                              {hashtag.trend}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {hashtag.engagement}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 p-3 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground mb-2">Selected hashtags:</p>
                      <p className="text-sm">{selectedHashtags.join(" ")}</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Post Actions */}
            {generatedCaption && (
              <Card className="border-border">
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">
                      <Send className="h-4 w-4 mr-2" />
                      Post Now
                    </Button>
                    <Button variant="outline" className="flex-1 bg-transparent">
                      <Calendar className="h-4 w-4 mr-2" />
                      Schedule Post
                    </Button>
                    <Button variant="outline" className="flex-1 bg-transparent">
                      <Download className="h-4 w-4 mr-2" />
                      Save Draft
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="schedule" className="space-y-6">
            <Card className="border-border">
              <CardHeader>
                <CardTitle>Scheduled Posts</CardTitle>
                <CardDescription>Manage your upcoming social media posts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {scheduledPosts.map((post) => (
                    <div key={post.id} className="flex gap-4 p-4 border border-border rounded-lg">
                      <img
                        src={post.image || "/placeholder.svg"}
                        alt="Scheduled post"
                        className="w-20 h-20 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <p className="font-medium mb-2 line-clamp-2">{post.caption}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span>{post.scheduledFor}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            {post.platforms.map((platformId) => {
                              const platform = platforms.find((p) => p.id === platformId)
                              if (!platform) return null
                              const Icon = platform.icon
                              return <Icon key={platformId} className={`h-4 w-4 ${platform.color}`} />
                            })}
                          </div>
                        </div>
                        <Badge variant="secondary">{post.status}</Badge>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          Edit
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="border-border">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Total Posts</p>
                      <p className="text-3xl font-bold text-foreground">127</p>
                      <div className="flex items-center mt-2">
                        <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                        <span className="text-sm text-green-600">+12%</span>
                      </div>
                    </div>
                    <MessageSquare className="h-8 w-8 text-primary" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Avg. Engagement</p>
                      <p className="text-3xl font-bold text-foreground">5.4%</p>
                      <div className="flex items-center mt-2">
                        <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                        <span className="text-sm text-green-600">+0.8%</span>
                      </div>
                    </div>
                    <TrendingUp className="h-8 w-8 text-secondary" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Total Reach</p>
                      <p className="text-3xl font-bold text-foreground">42.1K</p>
                      <div className="flex items-center mt-2">
                        <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                        <span className="text-sm text-green-600">+18%</span>
                      </div>
                    </div>
                    <Eye className="h-8 w-8 text-accent" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-border">
              <CardHeader>
                <CardTitle>Top Performing Content</CardTitle>
                <CardDescription>Your most successful posts this month</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {scheduledPosts.map((post, index) => (
                    <div key={post.id} className="flex gap-4 p-4 border border-border rounded-lg">
                      <img
                        src={post.image || "/placeholder.svg"}
                        alt="Top post"
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <p className="font-medium mb-2 line-clamp-1">{post.caption}</p>
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Likes:</span>
                            <span className="font-semibold ml-1">1.2K</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Comments:</span>
                            <span className="font-semibold ml-1">89</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Shares:</span>
                            <span className="font-semibold ml-1">34</span>
                          </div>
                        </div>
                      </div>
                      <Badge variant="default">#{index + 1}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <Footer />
    </div>
  )
}

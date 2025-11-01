"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Package,
  Users,
  Eye,
  Heart,
  Plus,
  Calendar,
  Instagram,
  Facebook,
  MessageSquare,
  Sparkles,
  Target,
  Clock,
} from "lucide-react"

const salesData = [
  { month: "Jan", revenue: 2400, orders: 24 },
  { month: "Feb", revenue: 1398, orders: 18 },
  { month: "Mar", revenue: 9800, orders: 45 },
  { month: "Apr", revenue: 3908, orders: 32 },
  { month: "May", revenue: 4800, orders: 38 },
  { month: "Jun", revenue: 3800, orders: 29 },
]

const socialMediaData = [
  { platform: "Instagram", followers: 15420, engagement: 4.2, posts: 45 },
  { platform: "Facebook", followers: 8930, engagement: 2.8, posts: 32 },
  { platform: "Pinterest", followers: 12100, engagement: 6.1, posts: 28 },
  { platform: "TikTok", followers: 5670, engagement: 8.4, posts: 15 },
]

const categoryData = [
  { name: "Pottery", value: 45, color: "#D2B48C" },
  { name: "Textiles", value: 30, color: "#A8B5A0" },
  { name: "Jewelry", value: 15, color: "#8B7355" },
  { name: "Wood Crafts", value: 10, color: "#F5F1EB" },
]

const recentOrders = [
  {
    id: "#1234",
    customer: "Sarah Johnson",
    product: "Ceramic Bowl Set",
    amount: 89.99,
    status: "Shipped",
    date: "2024-01-15",
  },
  {
    id: "#1235",
    customer: "Mike Chen",
    product: "Woven Blanket",
    amount: 156.0,
    status: "Processing",
    date: "2024-01-14",
  },
  {
    id: "#1236",
    customer: "Emma Wilson",
    product: "Wooden Vase",
    amount: 75.5,
    status: "Delivered",
    date: "2024-01-13",
  },
  {
    id: "#1237",
    customer: "David Brown",
    product: "Silver Ring",
    amount: 125.0,
    status: "Pending",
    date: "2024-01-12",
  },
]

const topProducts = [
  { name: "Ceramic Bowl Set", sales: 45, revenue: 4049.55, image: "/ceramic-pottery-bowls-handmade.jpg" },
  { name: "Woven Throw Blanket", sales: 32, revenue: 4992.0, image: "/handwoven-textile-scarves-colorful.jpg" },
  { name: "Reclaimed Wood Table", sales: 12, revenue: 5100.0, image: "/handcrafted-wooden-furniture-artisan.jpg" },
  { name: "Sterling Silver Rings", sales: 28, revenue: 2184.0, image: "/placeholder.svg?key=jewelry1" },
]

export default function DashboardPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("30d")

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2">Seller Dashboard</h1>
            <p className="text-lg text-muted-foreground">
              Welcome back, Sarah! Here's how your business is performing.
            </p>
          </div>
          <div className="flex gap-3 mt-4 md:mt-0">
            <Button variant="outline">
              <Calendar className="h-4 w-4 mr-2" />
              Last 30 days
            </Button>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Revenue</p>
                  <p className="text-3xl font-bold text-foreground">$12,426</p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                    <span className="text-sm text-green-600">+12.5%</span>
                    <span className="text-sm text-muted-foreground ml-1">vs last month</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <DollarSign className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Orders</p>
                  <p className="text-3xl font-bold text-foreground">186</p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                    <span className="text-sm text-green-600">+8.2%</span>
                    <span className="text-sm text-muted-foreground ml-1">vs last month</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                  <Package className="h-6 w-6 text-secondary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Social Followers</p>
                  <p className="text-3xl font-bold text-foreground">42.1K</p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                    <span className="text-sm text-green-600">+15.3%</span>
                    <span className="text-sm text-muted-foreground ml-1">vs last month</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Users className="h-6 w-6 text-accent" />
                </div>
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
                    <TrendingDown className="h-4 w-4 text-red-600 mr-1" />
                    <span className="text-sm text-red-600">-2.1%</span>
                    <span className="text-sm text-muted-foreground ml-1">vs last month</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* AI Insights */}
        <Card className="border-border mb-8 bg-gradient-to-r from-primary/5 to-secondary/5">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              <CardTitle className="text-xl">AI Insights</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-background/50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Target className="h-4 w-4 text-primary" />
                  <span className="font-semibold text-sm">Performance Tip</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Your pottery posts perform 40% better on Instagram. Consider posting more ceramic content.
                </p>
              </div>
              <div className="bg-background/50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="h-4 w-4 text-secondary" />
                  <span className="font-semibold text-sm">Best Time</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Post between 2-4 PM on weekdays for 25% higher engagement rates.
                </p>
              </div>
              <div className="bg-background/50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="h-4 w-4 text-accent" />
                  <span className="font-semibold text-sm">Trending</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  #HandmadeWithLove and #ArtisanMade are trending in your category this week.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="social">Social Media</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Revenue Chart */}
              <Card className="border-border">
                <CardHeader>
                  <CardTitle>Revenue Overview</CardTitle>
                  <CardDescription>Monthly revenue and order trends</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={salesData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#F5F1EB" />
                      <XAxis dataKey="month" stroke="#8B7355" />
                      <YAxis stroke="#8B7355" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#FFF8F0",
                          border: "1px solid #D2B48C",
                          borderRadius: "8px",
                        }}
                      />
                      <Bar dataKey="revenue" fill="#D2B48C" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Category Performance */}
              <Card className="border-border">
                <CardHeader>
                  <CardTitle>Sales by Category</CardTitle>
                  <CardDescription>Product category breakdown</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={120}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    {categoryData.map((category, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: category.color }} />
                        <span className="text-sm text-muted-foreground">
                          {category.name} ({category.value}%)
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Top Products */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle>Top Performing Products</CardTitle>
                <CardDescription>Your best-selling items this month</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topProducts.map((product, index) => (
                    <div key={index} className="flex items-center gap-4 p-4 bg-card rounded-lg border border-border">
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground">{product.name}</h4>
                        <div className="flex items-center gap-4 mt-1">
                          <span className="text-sm text-muted-foreground">{product.sales} sales</span>
                          <span className="text-sm font-semibold text-primary">
                            ${product.revenue.toLocaleString()}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant="secondary">#{index + 1}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="products" className="space-y-6">
            <Card className="border-border">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Product Management</CardTitle>
                    <CardDescription>Manage your product listings and inventory</CardDescription>
                  </div>
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Product
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {topProducts.map((product, index) => (
                    <Card key={index} className="border-border">
                      <div className="aspect-square relative overflow-hidden rounded-t-lg">
                        <img
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                        <Badge className="absolute top-2 right-2 bg-primary text-primary-foreground">Active</Badge>
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold mb-2">{product.name}</h3>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-lg font-bold text-primary">
                            ${(product.revenue / product.sales).toFixed(2)}
                          </span>
                          <span className="text-sm text-muted-foreground">{product.sales} sold</span>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                            Edit
                          </Button>
                          <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="orders" className="space-y-6">
            <Card className="border-border">
              <CardHeader>
                <CardTitle>Recent Orders</CardTitle>
                <CardDescription>Track and manage your customer orders</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Order ID</TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead>Product</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentOrders.map((order) => (
                      <TableRow key={order.id}>
                        <TableCell className="font-medium">{order.id}</TableCell>
                        <TableCell>{order.customer}</TableCell>
                        <TableCell>{order.product}</TableCell>
                        <TableCell>${order.amount}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              order.status === "Delivered"
                                ? "default"
                                : order.status === "Shipped"
                                  ? "secondary"
                                  : order.status === "Processing"
                                    ? "outline"
                                    : "destructive"
                            }
                          >
                            {order.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{order.date}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="social" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {socialMediaData.map((platform, index) => (
                <Card key={index} className="border-border">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      {platform.platform === "Instagram" && <Instagram className="h-6 w-6 text-pink-600" />}
                      {platform.platform === "Facebook" && <Facebook className="h-6 w-6 text-blue-600" />}
                      {platform.platform === "Pinterest" && <div className="w-6 h-6 bg-red-600 rounded-full" />}
                      {platform.platform === "TikTok" && <div className="w-6 h-6 bg-black rounded-full" />}
                      <CardTitle>{platform.platform}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Followers</span>
                        <span className="font-semibold">{platform.followers.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Engagement Rate</span>
                        <span className="font-semibold">{platform.engagement}%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Posts This Month</span>
                        <span className="font-semibold">{platform.posts}</span>
                      </div>
                      <Progress value={platform.engagement * 10} className="h-2" />
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Create Post
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="border-border">
              <CardHeader>
                <CardTitle>Social Media Performance</CardTitle>
                <CardDescription>Track your social media growth and engagement</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F5F1EB" />
                    <XAxis dataKey="month" stroke="#8B7355" />
                    <YAxis stroke="#8B7355" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#FFF8F0",
                        border: "1px solid #D2B48C",
                        borderRadius: "8px",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="orders"
                      stroke="#D2B48C"
                      strokeWidth={3}
                      dot={{ fill: "#D2B48C", strokeWidth: 2, r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <Footer />
    </div>
  )
}

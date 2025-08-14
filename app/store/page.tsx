"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ShoppingCart, Crown, Package, Palette, Star, Zap, Shield, Plus, Minus } from "lucide-react"
import { useCart } from "@/hooks/use-cart"

const ranks = [
  {
    id: "vip",
    name: "VIP",
    price: 9.99,
    originalPrice: 14.99,
    color: "from-yellow-400 to-yellow-600",
    icon: <Crown className="h-6 w-6" />,
    features: [
      "VIP Chat Prefix",
      "Access to VIP Lounge",
      "2x XP Multiplier",
      "5 Home Locations",
      "Priority Queue Access",
      "Exclusive VIP Kit",
    ],
    popular: false,
  },
  {
    id: "premium",
    name: "Premium",
    price: 19.99,
    originalPrice: 29.99,
    color: "from-purple-400 to-purple-600",
    icon: <Star className="h-6 w-6" />,
    features: [
      "All VIP Features",
      "Premium Chat Prefix",
      "3x XP Multiplier",
      "10 Home Locations",
      "Access to Premium Worlds",
      "Monthly Premium Kit",
      "Custom Nickname Colors",
    ],
    popular: true,
  },
  {
    id: "elite",
    name: "Elite",
    price: 39.99,
    originalPrice: 59.99,
    color: "from-cyan-400 to-blue-600",
    icon: <Zap className="h-6 w-6" />,
    features: [
      "All Premium Features",
      "Elite Chat Prefix",
      "5x XP Multiplier",
      "Unlimited Homes",
      "Access to Elite Dungeons",
      "Weekly Elite Kit",
      "Custom Join/Leave Messages",
      "Exclusive Elite Cosmetics",
    ],
    popular: false,
  },
]

const items = [
  {
    id: "diamond-kit",
    name: "Diamond Starter Kit",
    price: 4.99,
    image: "💎",
    description: "Complete diamond armor set with enchantments and tools",
    category: "Kits",
    features: ["Full Diamond Armor", "Diamond Tools", "Enchanted Items", "Food & Potions"],
  },
  {
    id: "spawner-pig",
    name: "Pig Spawner",
    price: 12.99,
    image: "🐷",
    description: "Pig mob spawner for your base",
    category: "Spawners",
    features: ["Pig Mob Spawner", "Instant Placement", "Silk Touch Pickable", "High Spawn Rate"],
  },
  {
    id: "claim-blocks",
    name: "1000 Claim Blocks",
    price: 7.99,
    image: "🏗️",
    description: "Expand your protected territory",
    category: "Land",
    features: ["1000 Claim Blocks", "Instant Delivery", "Stackable Purchase", "Permanent"],
  },
  {
    id: "experience-bottle",
    name: "XP Bottle Stack",
    price: 2.99,
    image: "🧪",
    description: "64 Experience bottles for quick leveling",
    category: "XP",
    features: ["64 XP Bottles", "High XP Value", "Instant Delivery", "Stackable"],
  },
]

const cosmetics = [
  {
    id: "rainbow-trail",
    name: "Rainbow Trail",
    price: 8.99,
    image: "🌈",
    description: "Leave a colorful rainbow trail as you move",
    category: "Trails",
    preview: "rainbow-trail.gif",
  },
  {
    id: "dragon-wings",
    name: "Dragon Wings",
    price: 15.99,
    image: "🐉",
    description: "Majestic dragon wings cosmetic",
    category: "Wings",
    preview: "dragon-wings.gif",
  },
  {
    id: "crown-hat",
    name: "Golden Crown",
    price: 6.99,
    image: "👑",
    description: "Royal golden crown hat",
    category: "Hats",
    preview: "crown-hat.gif",
  },
  {
    id: "fire-aura",
    name: "Fire Aura",
    price: 12.99,
    image: "🔥",
    description: "Blazing fire aura around your character",
    category: "Auras",
    preview: "fire-aura.gif",
  },
]

export default function StorePage() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeTab, setActiveTab] = useState("ranks")
  const { cart, addToCart, removeFromCart, getCartTotal, getCartCount } = useCart()

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-cyan-50">
      <Header />

      <div className="pt-20 pb-20">
        <div className="container mx-auto px-4">
          <div
            className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            {/* Header */}
            <div className="text-center mb-12">
              <h1 className="text-5xl font-bold text-gray-800 mb-4">
                Server{" "}
                <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Store</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
                Support the server and unlock exclusive features, items, and cosmetics
              </p>

              {/* Cart Summary */}
              <div className="flex justify-center mb-8">
                <Card className="bg-white/80 backdrop-blur-sm border border-gray-200 shadow-lg">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-4">
                      <ShoppingCart className="h-5 w-5 text-blue-600" />
                      <span className="text-gray-800 font-medium">
                        Cart: {getCartCount()} items - ${getCartTotal().toFixed(2)}
                      </span>
                      {getCartCount() > 0 && (
                        <Button
                          size="sm"
                          className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
                        >
                          Checkout
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Store Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-white border border-gray-200 shadow-sm mb-8">
                <TabsTrigger
                  value="ranks"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-cyan-500 data-[state=active]:text-white"
                >
                  <Crown className="h-4 w-4 mr-2" />
                  Ranks
                </TabsTrigger>
                <TabsTrigger
                  value="items"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-cyan-500 data-[state=active]:text-white"
                >
                  <Package className="h-4 w-4 mr-2" />
                  Items
                </TabsTrigger>
                <TabsTrigger
                  value="cosmetics"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-cyan-500 data-[state=active]:text-white"
                >
                  <Palette className="h-4 w-4 mr-2" />
                  Cosmetics
                </TabsTrigger>
              </TabsList>

              {/* Ranks Tab */}
              <TabsContent value="ranks">
                <div className="grid md:grid-cols-3 gap-8 mb-12">
                  {ranks.map((rank, index) => (
                    <Card
                      key={rank.id}
                      className={`bg-white border border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300 transform hover:scale-105 relative ${
                        rank.popular ? "ring-2 ring-blue-300" : ""
                      }`}
                      style={{ transitionDelay: `${index * 200}ms` }}
                    >
                      {rank.popular && (
                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                          <Badge className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-4 py-1">
                            Most Popular
                          </Badge>
                        </div>
                      )}
                      <CardHeader className="text-center">
                        <div
                          className={`w-16 h-16 bg-gradient-to-br ${rank.color} rounded-full flex items-center justify-center mx-auto mb-4`}
                        >
                          {rank.icon}
                        </div>
                        <CardTitle className="text-gray-800 text-2xl">{rank.name}</CardTitle>
                        <div className="space-y-2">
                          <div className="text-3xl font-bold text-gray-800">${rank.price}</div>
                          <div className="text-gray-500 line-through text-lg">${rank.originalPrice}</div>
                          <Badge className="bg-red-100 text-red-600 border-red-200">
                            {Math.round(((rank.originalPrice - rank.price) / rank.originalPrice) * 100)}% OFF
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-3 mb-6">
                          {rank.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center space-x-2 text-gray-700">
                              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                        <Button
                          onClick={() => addToCart({ ...rank, type: "rank" })}
                          className={`w-full bg-gradient-to-r ${rank.color} hover:opacity-90 text-white font-semibold py-3 rounded-lg transform hover:scale-105 transition-all duration-300`}
                        >
                          <ShoppingCart className="mr-2 h-4 w-4" />
                          Add to Cart
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Items Tab */}
              <TabsContent value="items">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {items.map((item, index) => (
                    <Card
                      key={item.id}
                      className="bg-white border border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                      style={{ transitionDelay: `${index * 100}ms` }}
                    >
                      <CardHeader className="text-center">
                        <div className="text-6xl mb-4">{item.image}</div>
                        <CardTitle className="text-gray-800 text-lg">{item.name}</CardTitle>
                        <Badge className="bg-blue-100 text-blue-600 border-blue-200 w-fit mx-auto">
                          {item.category}
                        </Badge>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-600 text-sm mb-4">{item.description}</p>
                        <ul className="space-y-2 mb-6">
                          {item.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center space-x-2 text-gray-600 text-sm">
                              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-2xl font-bold text-gray-800">${item.price}</span>
                          <div className="flex items-center space-x-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => removeFromCart(item.id)}
                              className="border-gray-300 text-gray-600 hover:bg-gray-50"
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="text-gray-800 min-w-[20px] text-center">
                              {cart.find((cartItem) => cartItem.id === item.id)?.quantity || 0}
                            </span>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => addToCart({ ...item, type: "item" })}
                              className="border-gray-300 text-gray-600 hover:bg-gray-50"
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                        <Button
                          onClick={() => addToCart({ ...item, type: "item" })}
                          className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white"
                        >
                          <ShoppingCart className="mr-2 h-4 w-4" />
                          Add to Cart
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Cosmetics Tab */}
              <TabsContent value="cosmetics">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {cosmetics.map((cosmetic, index) => (
                    <Card
                      key={cosmetic.id}
                      className="bg-white border border-gray-200 hover:border-purple-300 hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                      style={{ transitionDelay: `${index * 100}ms` }}
                    >
                      <CardHeader className="text-center">
                        <div className="text-6xl mb-4">{cosmetic.image}</div>
                        <CardTitle className="text-gray-800 text-lg">{cosmetic.name}</CardTitle>
                        <Badge className="bg-purple-100 text-purple-600 border-purple-200 w-fit mx-auto">
                          {cosmetic.category}
                        </Badge>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-600 text-sm mb-4">{cosmetic.description}</p>
                        <div className="bg-gray-50 rounded-lg p-4 mb-4">
                          <div className="text-center text-gray-600 text-sm">Preview Available</div>
                          <div className="text-center text-blue-600 text-xs mt-1">View in-game before purchase</div>
                        </div>
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-2xl font-bold text-gray-800">${cosmetic.price}</span>
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-gray-300 text-gray-600 hover:bg-gray-50 bg-transparent"
                          >
                            Preview
                          </Button>
                        </div>
                        <Button
                          onClick={() => addToCart({ ...cosmetic, type: "cosmetic" })}
                          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                        >
                          <ShoppingCart className="mr-2 h-4 w-4" />
                          Add to Cart
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>

            {/* Payment Methods */}
            <Card className="bg-white border border-gray-200 shadow-lg mt-12">
              <CardHeader>
                <CardTitle className="text-gray-800 text-center">Secure Payment Methods</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex justify-center items-center space-x-8 flex-wrap gap-4">
                  <div className="flex items-center space-x-2 text-gray-700">
                    <Shield className="h-5 w-5 text-green-500" />
                    <span>SSL Secured</span>
                  </div>
                  <div className="text-gray-700">PayPal</div>
                  <div className="text-gray-700">Stripe</div>
                  <div className="text-gray-700">Credit Cards</div>
                  <div className="text-gray-700">Cryptocurrency</div>
                </div>
                <p className="text-center text-gray-600 text-sm mt-4">
                  All purchases are processed securely. Items are delivered instantly upon payment confirmation.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

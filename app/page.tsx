"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Shield, Zap, Server, Play, ArrowRight, Star, Crown, Gem, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false)
  const [onlinePlayers, setOnlinePlayers] = useState(127)

  useEffect(() => {
    setIsVisible(true)
    // Simulate live player count
    const interval = setInterval(() => {
      setOnlinePlayers((prev) => Math.max(80, Math.min(200, prev + Math.floor(Math.random() * 10) - 5)))
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-cyan-50">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-20 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-cyan-500/5 to-transparent"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div
            className={`text-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <div className="mb-8">
              <Badge className="bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 border-blue-200 px-6 py-2 text-sm font-semibold">
                🎮 Premium Minecraft Experience
              </Badge>
            </div>

            <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-gray-800 via-blue-600 to-cyan-600 bg-clip-text text-transparent leading-tight">
              CraftWorld
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              Experience the ultimate Minecraft adventure with cutting-edge features, an amazing community, and endless
              possibilities
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-10 py-4 text-lg font-bold rounded-xl transform hover:scale-105 transition-all duration-300 shadow-xl"
              >
                <Play className="mr-3 h-6 w-6" />
                Join Server Now
              </Button>
              <Link href="/about">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-gray-300 text-gray-700 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300 px-10 py-4 text-lg font-bold rounded-xl transform hover:scale-105 transition-all duration-300 bg-white"
                >
                  Learn More
                  <ArrowRight className="ml-3 h-6 w-6" />
                </Button>
              </Link>
            </div>

            {/* Server Stats */}
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <Card className="bg-white/80 backdrop-blur-sm border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-gray-800 mb-2">{onlinePlayers}</div>
                  <div className="text-gray-600">Players Online</div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Server className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-gray-800 mb-2">99.9%</div>
                  <div className="text-gray-600">Server Uptime</div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-gray-800 mb-2">15K+</div>
                  <div className="text-gray-600">Community Members</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Why Choose{" "}
              <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                CraftWorld?
              </span>
            </h2>
            <p className="text-gray-600 text-xl max-w-3xl mx-auto">
              Discover what makes our server the premier destination for Minecraft enthusiasts worldwide
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-white border border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all duration-500 transform hover:scale-105 group">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Zap className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Lightning Fast</h3>
                <p className="text-gray-600 leading-relaxed">
                  Experience lag-free gameplay with our enterprise-grade servers and optimized performance that keeps
                  you in the action
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white border border-gray-200 hover:border-purple-300 hover:shadow-xl transition-all duration-500 transform hover:scale-105 group">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Shield className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Ultra Secure</h3>
                <p className="text-gray-600 leading-relaxed">
                  Protected by advanced anti-grief systems and professional moderation team ensuring a safe environment
                  for all players
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white border border-gray-200 hover:border-emerald-300 hover:shadow-xl transition-all duration-500 transform hover:scale-105 group">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Users className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Amazing Community</h3>
                <p className="text-gray-600 leading-relaxed">
                  Join thousands of players in our Discord-integrated community with regular events, competitions, and
                  friendships
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Server Ranks Preview */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Choose Your{" "}
              <span className="bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">Rank</span>
            </h2>
            <p className="text-gray-600 text-xl max-w-2xl mx-auto">
              Unlock exclusive features and support the server with our premium ranks
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* VIP Rank */}
            <Card className="bg-white border border-gray-200 hover:border-yellow-300 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">VIP</h3>
                <div className="text-3xl font-bold text-yellow-600 mb-4">$9.99</div>
                <p className="text-gray-600 text-sm mb-6">Perfect for new players</p>
                <Link href="/store">
                  <Button className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-semibold rounded-lg">
                    Get VIP
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Premium Rank */}
            <Card className="bg-white border-2 border-purple-300 hover:border-purple-400 hover:shadow-xl transition-all duration-300 transform hover:scale-105 relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 font-bold">
                  Most Popular
                </Badge>
              </div>
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Gem className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Premium</h3>
                <div className="text-3xl font-bold text-purple-600 mb-4">$19.99</div>
                <p className="text-gray-600 text-sm mb-6">Best value for money</p>
                <Link href="/store">
                  <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-lg">
                    Get Premium
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Elite Rank */}
            <Card className="bg-white border border-gray-200 hover:border-cyan-300 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Crown className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Elite</h3>
                <div className="text-3xl font-bold text-cyan-600 mb-4">$39.99</div>
                <p className="text-gray-600 text-sm mb-6">Ultimate experience</p>
                <Link href="/store">
                  <Button className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold rounded-lg">
                    Get Elite
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Ready to Start Your{" "}
              <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Adventure?
              </span>
            </h2>
            <p className="text-gray-600 text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
              Join thousands of players in the most innovative Minecraft server experience. Your journey begins now!
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-12 py-4 text-xl font-bold rounded-xl transform hover:scale-105 transition-all duration-300 shadow-xl"
              >
                <Server className="mr-3 h-6 w-6" />
                Connect Now
              </Button>
              <Link href="/store">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-gray-300 text-gray-700 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300 px-12 py-4 text-xl font-bold rounded-xl transform hover:scale-105 transition-all duration-300 bg-white"
                >
                  Visit Store
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

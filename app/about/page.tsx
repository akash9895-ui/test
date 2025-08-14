"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import { Card, CardContent } from "@/components/ui/card"
import { Users, Calendar, Award, Target, Heart, Zap } from "lucide-react"

export default function AboutPage() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const stats = [
    { icon: Users, label: "Total Players", value: "15,000+" },
    { icon: Calendar, label: "Years Online", value: "4+" },
    { icon: Award, label: "Events Hosted", value: "500+" },
    { icon: Target, label: "Uptime", value: "99.9%" },
  ]

  const team = [
    {
      name: "Alex_Admin",
      role: "Server Owner",
      description: "Passionate Minecraft enthusiast with 8+ years of server management experience.",
      avatar: "🎮",
    },
    {
      name: "Sarah_Dev",
      role: "Lead Developer",
      description: "Full-stack developer specializing in Minecraft plugins and web development.",
      avatar: "💻",
    },
    {
      name: "Mike_Mod",
      role: "Community Manager",
      description: "Dedicated to fostering a positive and inclusive gaming environment.",
      avatar: "🛡️",
    },
    {
      name: "Emma_Event",
      role: "Event Coordinator",
      description: "Creative mind behind our exciting server events and competitions.",
      avatar: "🎉",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div
            className={`text-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              About{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                CraftWorld
              </span>
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Discover the story behind one of the most innovative and community-driven Minecraft servers
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
              <CardContent className="p-12">
                <div className="text-center mb-8">
                  <Heart className="h-12 w-12 text-red-400 mx-auto mb-4" />
                  <h2 className="text-3xl font-bold text-white mb-4">Our Story</h2>
                </div>
                <div className="prose prose-invert max-w-none">
                  <p className="text-slate-300 text-lg leading-relaxed mb-6">
                    CraftWorld began in 2020 as a small passion project among friends who shared a love for Minecraft.
                    What started as a simple survival server has evolved into a thriving community of over 15,000
                    players from around the globe.
                  </p>
                  <p className="text-slate-300 text-lg leading-relaxed mb-6">
                    Our mission is simple: create the most engaging, fair, and innovative Minecraft experience possible.
                    We believe that great gameplay comes from great community, which is why we've invested heavily in
                    Discord integration, custom features, and regular community events.
                  </p>
                  <p className="text-slate-300 text-lg leading-relaxed">
                    Today, CraftWorld stands as a testament to what's possible when passionate gamers come together to
                    build something extraordinary. We're not just a server – we're a home for Minecraft enthusiasts who
                    want to be part of something bigger.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">By the Numbers</h2>
            <p className="text-slate-400 text-lg">Our community's growth speaks for itself</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <Card
                key={index}
                className="bg-slate-800/50 border-slate-700 hover:border-blue-500/50 transition-all duration-300 transform hover:scale-105 backdrop-blur-sm"
              >
                <CardContent className="p-8 text-center">
                  <stat.icon className="h-12 w-12 text-cyan-400 mx-auto mb-4" />
                  <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                  <div className="text-slate-400">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Meet Our Team</h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              The dedicated individuals who make CraftWorld possible
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card
                key={index}
                className="bg-slate-800/50 border-slate-700 hover:border-blue-500/50 transition-all duration-300 transform hover:scale-105 backdrop-blur-sm"
              >
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-4">{member.avatar}</div>
                  <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
                  <div className="text-cyan-400 font-semibold mb-4">{member.role}</div>
                  <p className="text-slate-400 text-sm">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-4">Our Values</h2>
              <p className="text-slate-400 text-lg">The principles that guide everything we do</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
                <CardContent className="p-8 text-center">
                  <Users className="h-12 w-12 text-blue-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-white mb-4">Community First</h3>
                  <p className="text-slate-400">
                    Every decision we make prioritizes the experience and wellbeing of our community members.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
                <CardContent className="p-8 text-center">
                  <Zap className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-white mb-4">Innovation</h3>
                  <p className="text-slate-400">
                    We constantly push boundaries to deliver unique features and experiences you won't find elsewhere.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
                <CardContent className="p-8 text-center">
                  <Award className="h-12 w-12 text-green-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-white mb-4">Excellence</h3>
                  <p className="text-slate-400">
                    From server performance to customer support, we strive for excellence in everything we do.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

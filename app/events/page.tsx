"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, Users, Trophy, Sword, Pickaxe, Crown, Gift } from "lucide-react"

const events = [
  {
    id: 1,
    title: "PvP Championship",
    description: "Battle it out in our monthly PvP tournament for glory and amazing prizes!",
    date: "2024-02-15",
    time: "19:00 UTC",
    participants: 64,
    maxParticipants: 64,
    status: "upcoming",
    prize: "Diamond Gear Set + $50 Store Credit",
    icon: <Sword className="h-5 w-5" />,
    category: "PvP",
  },
  {
    id: 2,
    title: "Build Competition: Futuristic Cities",
    description: "Show off your architectural skills in our themed building contest!",
    date: "2024-02-20",
    time: "16:00 UTC",
    participants: 23,
    maxParticipants: 50,
    status: "registration",
    prize: "Custom Title + Featured Build Showcase",
    icon: <Pickaxe className="h-5 w-5" />,
    category: "Building",
  },
  {
    id: 3,
    title: "Treasure Hunt Extravaganza",
    description: "Explore the world and find hidden treasures in this server-wide event!",
    date: "2024-02-25",
    time: "18:00 UTC",
    participants: 89,
    maxParticipants: 100,
    status: "live",
    prize: "Rare Items + XP Boost",
    icon: <Trophy className="h-5 w-5" />,
    category: "Adventure",
  },
  {
    id: 4,
    title: "Community Giveaway",
    description: "Weekly giveaway for active Discord members with amazing prizes!",
    date: "2024-02-28",
    time: "20:00 UTC",
    participants: 156,
    maxParticipants: 200,
    status: "upcoming",
    prize: "Minecraft Account + Server VIP Rank",
    icon: <Gift className="h-5 w-5" />,
    category: "Giveaway",
  },
]

export default function EventsPage() {
  const [isVisible, setIsVisible] = useState(false)
  const [filter, setFilter] = useState<string>("all")

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "live":
        return "bg-red-500/20 text-red-400 border-red-500/50"
      case "upcoming":
        return "bg-blue-500/20 text-blue-400 border-blue-500/50"
      case "registration":
        return "bg-green-500/20 text-green-400 border-green-500/50"
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/50"
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "PvP":
        return "bg-red-500/20 text-red-400"
      case "Building":
        return "bg-blue-500/20 text-blue-400"
      case "Adventure":
        return "bg-green-500/20 text-green-400"
      case "Giveaway":
        return "bg-purple-500/20 text-purple-400"
      default:
        return "bg-gray-500/20 text-gray-400"
    }
  }

  const filteredEvents = filter === "all" ? events : events.filter((event) => event.category.toLowerCase() === filter)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
      <Header />

      <div className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div
            className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <div className="text-center mb-12">
              <h1 className="text-5xl font-bold text-white mb-4">
                Server{" "}
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Events</span>
              </h1>
              <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                Join exciting events, compete with other players, and win amazing prizes!
              </p>
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {["all", "pvp", "building", "adventure", "giveaway"].map((filterOption) => (
                <Button
                  key={filterOption}
                  onClick={() => setFilter(filterOption)}
                  variant={filter === filterOption ? "default" : "outline"}
                  className={`${
                    filter === filterOption
                      ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white"
                      : "border-slate-600 text-slate-300 hover:bg-slate-800"
                  } transition-all duration-300`}
                >
                  {filterOption.charAt(0).toUpperCase() + filterOption.slice(1)}
                </Button>
              ))}
            </div>

            <div className="grid gap-6 max-w-6xl mx-auto">
              {filteredEvents.map((event, index) => (
                <Card
                  key={event.id}
                  className={`bg-slate-800/50 border-slate-700 hover:border-blue-500/50 transition-all duration-500 transform hover:scale-[1.02] backdrop-blur-sm ${
                    isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
                  }`}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  <CardHeader>
                    <div className="flex items-center justify-between flex-wrap gap-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                          {event.icon}
                        </div>
                        <div>
                          <CardTitle className="text-white text-xl">{event.title}</CardTitle>
                          <Badge className={getCategoryColor(event.category)}>{event.category}</Badge>
                        </div>
                      </div>
                      <Badge className={getStatusColor(event.status)}>
                        {event.status === "live" && (
                          <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse mr-2" />
                        )}
                        {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-300 mb-6">{event.description}</p>

                    <div className="grid md:grid-cols-4 gap-4 mb-6">
                      <div className="flex items-center space-x-2 text-slate-300">
                        <Calendar className="h-4 w-4 text-cyan-400" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-slate-300">
                        <Clock className="h-4 w-4 text-cyan-400" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-slate-300">
                        <Users className="h-4 w-4 text-cyan-400" />
                        <span>
                          {event.participants}/{event.maxParticipants}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2 text-slate-300">
                        <Crown className="h-4 w-4 text-yellow-400" />
                        <span className="text-yellow-400 font-semibold">Prize Event</span>
                      </div>
                    </div>

                    <div className="bg-slate-700/50 rounded-lg p-4 mb-6">
                      <h4 className="text-white font-semibold mb-2">🏆 Prize Pool</h4>
                      <p className="text-cyan-400 font-medium">{event.prize}</p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="text-sm text-slate-400">
                        {event.participants >= event.maxParticipants ? (
                          <span className="text-red-400 font-semibold">Event Full</span>
                        ) : (
                          <span>{event.maxParticipants - event.participants} spots remaining</span>
                        )}
                      </div>
                      <Button
                        className={`${
                          event.status === "live"
                            ? "bg-red-500 hover:bg-red-600"
                            : event.status === "registration" || event.status === "upcoming"
                              ? "bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700"
                              : "bg-gray-600 hover:bg-gray-700"
                        } transform hover:scale-105 transition-all duration-300`}
                        disabled={event.participants >= event.maxParticipants}
                      >
                        {event.status === "live"
                          ? "Join Now"
                          : event.status === "registration" || event.status === "upcoming"
                            ? "Register"
                            : "View Details"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

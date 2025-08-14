"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Crown, Sword, Shield } from "lucide-react"

const players = [
  { name: "Steve_Builder", status: "online", rank: "VIP", playtime: "245h", level: 67 },
  { name: "Alex_Miner", status: "online", rank: "Premium", playtime: "189h", level: 52 },
  { name: "Creeper_Hunter", status: "online", rank: "VIP", playtime: "156h", level: 43 },
  { name: "Diamond_Digger", status: "away", rank: "Member", playtime: "98h", level: 28 },
  { name: "Redstone_Master", status: "online", rank: "Premium", playtime: "312h", level: 89 },
  { name: "Ender_Explorer", status: "online", rank: "VIP", playtime: "203h", level: 61 },
  { name: "Nether_Walker", status: "offline", rank: "Member", playtime: "67h", level: 19 },
  { name: "Block_Breaker", status: "online", rank: "Premium", playtime: "178h", level: 45 },
]

export default function PlayersList() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const getRankIcon = (rank: string) => {
    switch (rank) {
      case "VIP":
        return <Crown className="h-4 w-4" />
      case "Premium":
        return <Sword className="h-4 w-4" />
      default:
        return <Shield className="h-4 w-4" />
    }
  }

  const getRankColor = (rank: string) => {
    switch (rank) {
      case "VIP":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/50"
      case "Premium":
        return "bg-purple-500/20 text-purple-400 border-purple-500/50"
      default:
        return "bg-slate-500/20 text-slate-400 border-slate-500/50"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online":
        return "bg-green-400"
      case "away":
        return "bg-yellow-400"
      default:
        return "bg-slate-400"
    }
  }

  return (
    <Card
      className={`bg-slate-800/50 border-slate-700 hover:border-blue-500/50 transition-all duration-500 backdrop-blur-sm ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <CardHeader>
        <CardTitle className="text-white flex items-center space-x-2">
          <Users className="h-5 w-5 text-cyan-400" />
          <span>Online Players</span>
          <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/50">
            {players.filter((p) => p.status === "online").length}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 max-h-96 overflow-y-auto custom-scrollbar">
          {players.map((player, index) => (
            <div
              key={player.name}
              className={`flex items-center justify-between p-3 bg-slate-700/50 rounded-lg border border-slate-600 hover:border-blue-500/30 transition-all duration-300 ${
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center space-x-3">
                <div
                  className={`w-3 h-3 rounded-full ${getStatusColor(player.status)} ${
                    player.status === "online" ? "animate-pulse" : ""
                  }`}
                ></div>
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center text-white text-xs font-bold">
                  {player.level}
                </div>
                <div>
                  <p className="text-white font-medium">{player.name}</p>
                  <p className="text-slate-400 text-sm">{player.playtime} played</p>
                </div>
              </div>
              <Badge className={getRankColor(player.rank)}>
                <span className="flex items-center space-x-1">
                  {getRankIcon(player.rank)}
                  <span>{player.rank}</span>
                </span>
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Server, Users, Cpu, Activity, Wifi, HardDrive, Zap } from "lucide-react"
import PlayersList from "@/components/players-list"
import StaffList from "@/components/staff-list"

export default function StatusPage() {
  const [isVisible, setIsVisible] = useState(false)
  const [serverStats, setServerStats] = useState({
    onlinePlayers: 127,
    maxPlayers: 200,
    cpuUsage: 45,
    ramUsage: 68,
    diskUsage: 32,
    uptime: "15 days, 7 hours",
    tps: 19.8,
    ping: 12,
  })

  useEffect(() => {
    setIsVisible(true)

    // Simulate real-time updates
    const interval = setInterval(() => {
      setServerStats((prev) => ({
        ...prev,
        onlinePlayers: Math.max(80, Math.min(200, prev.onlinePlayers + Math.floor(Math.random() * 10) - 5)),
        cpuUsage: Math.max(20, Math.min(80, prev.cpuUsage + Math.floor(Math.random() * 10) - 5)),
        ramUsage: Math.max(40, Math.min(90, prev.ramUsage + Math.floor(Math.random() * 6) - 3)),
        diskUsage: Math.max(25, Math.min(50, prev.diskUsage + Math.floor(Math.random() * 4) - 2)),
        tps: Math.max(18.0, Math.min(20.0, prev.tps + Math.random() * 0.4 - 0.2)),
        ping: Math.max(8, Math.min(25, prev.ping + Math.floor(Math.random() * 4) - 2)),
      }))
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const servers = [
    { name: "Survival Main", status: "online", players: 89, maxPlayers: 100, ping: 12, tps: 19.8 },
    { name: "Creative World", status: "online", players: 23, maxPlayers: 50, ping: 8, tps: 20.0 },
    { name: "Skyblock Island", status: "online", players: 15, maxPlayers: 30, ping: 15, tps: 19.5 },
    { name: "PvP Arena", status: "maintenance", players: 0, maxPlayers: 20, ping: 0, tps: 0 },
    { name: "Event Server", status: "online", players: 5, maxPlayers: 25, ping: 10, tps: 19.9 },
  ]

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
                Live{" "}
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Status</span>
              </h1>
              <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                Real-time server information and performance metrics
              </p>
            </div>

            {/* Overall Status Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card className="bg-slate-800/50 border-slate-700 hover:border-blue-500/50 transition-all duration-300 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm">Online Players</p>
                      <p className="text-3xl font-bold text-white">{serverStats.onlinePlayers}</p>
                      <p className="text-slate-500 text-xs">of {serverStats.maxPlayers} max</p>
                    </div>
                    <Users className="h-8 w-8 text-cyan-400" />
                  </div>
                  <Progress value={(serverStats.onlinePlayers / serverStats.maxPlayers) * 100} className="mt-3" />
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700 hover:border-blue-500/50 transition-all duration-300 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm">CPU Usage</p>
                      <p className="text-3xl font-bold text-white">{serverStats.cpuUsage}%</p>
                      <p className="text-slate-500 text-xs">8 cores available</p>
                    </div>
                    <Cpu className="h-8 w-8 text-blue-400" />
                  </div>
                  <Progress value={serverStats.cpuUsage} className="mt-3" />
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700 hover:border-blue-500/50 transition-all duration-300 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm">RAM Usage</p>
                      <p className="text-3xl font-bold text-white">{serverStats.ramUsage}%</p>
                      <p className="text-slate-500 text-xs">32GB total</p>
                    </div>
                    <Activity className="h-8 w-8 text-green-400" />
                  </div>
                  <Progress value={serverStats.ramUsage} className="mt-3" />
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700 hover:border-blue-500/50 transition-all duration-300 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm">Server Status</p>
                      <p className="text-2xl font-bold text-green-400">ONLINE</p>
                      <p className="text-slate-500 text-xs">{serverStats.uptime}</p>
                    </div>
                    <div className="flex flex-col items-center">
                      <Server className="h-8 w-8 text-green-400" />
                      <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse mt-1"></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Performance Metrics */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <Zap className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
                  <div className="text-3xl font-bold text-white mb-2">{serverStats.tps.toFixed(1)}</div>
                  <div className="text-slate-400">TPS (Ticks Per Second)</div>
                  <div className="text-sm text-green-400 mt-1">Excellent Performance</div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <Wifi className="h-12 w-12 text-blue-400 mx-auto mb-4" />
                  <div className="text-3xl font-bold text-white mb-2">{serverStats.ping}ms</div>
                  <div className="text-slate-400">Average Ping</div>
                  <div className="text-sm text-green-400 mt-1">Low Latency</div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <HardDrive className="h-12 w-12 text-purple-400 mx-auto mb-4" />
                  <div className="text-3xl font-bold text-white mb-2">{serverStats.diskUsage}%</div>
                  <div className="text-slate-400">Disk Usage</div>
                  <div className="text-sm text-green-400 mt-1">Plenty of Space</div>
                </CardContent>
              </Card>
            </div>

            {/* Server Instances */}
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm mb-8">
              <CardHeader>
                <CardTitle className="text-white flex items-center space-x-2">
                  <Server className="h-5 w-5 text-cyan-400" />
                  <span>Server Instances</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {servers.map((server, index) => (
                    <div
                      key={server.name}
                      className={`flex items-center justify-between p-4 bg-slate-700/50 rounded-lg border border-slate-600 hover:border-blue-500/50 transition-all duration-300 ${
                        isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
                      }`}
                      style={{ transitionDelay: `${index * 100}ms` }}
                    >
                      <div className="flex items-center space-x-4">
                        <div
                          className={`w-3 h-3 rounded-full ${
                            server.status === "online" ? "bg-green-400 animate-pulse" : "bg-red-400"
                          }`}
                        ></div>
                        <div>
                          <h3 className="text-white font-semibold">{server.name}</h3>
                          <p className="text-slate-400 text-sm">
                            {server.players}/{server.maxPlayers} players
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-6">
                        <div className="text-center">
                          <p className="text-slate-400 text-xs">TPS</p>
                          <p className="text-white font-semibold">{server.tps.toFixed(1)}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-slate-400 text-xs">Ping</p>
                          <p className="text-white font-semibold">{server.ping}ms</p>
                        </div>
                        <Badge
                          className={
                            server.status === "online"
                              ? "bg-green-500/20 text-green-400 border-green-500/50"
                              : "bg-red-500/20 text-red-400 border-red-500/50"
                          }
                        >
                          {server.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Players and Staff Lists */}
            <div className="grid lg:grid-cols-2 gap-8">
              <PlayersList />
              <StaffList />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

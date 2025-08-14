"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Crown, Star, Users, Code, Calendar } from "lucide-react"

const staff = [
  { name: "AdminCraft", status: "online", role: "Owner", joinDate: "2020-01-15", discord: "AdminCraft#0001" },
  { name: "ModeratorMax", status: "online", role: "Admin", joinDate: "2020-06-20", discord: "ModMax#0002" },
  { name: "HelperHero", status: "away", role: "Moderator", joinDate: "2021-03-10", discord: "Helper#0003" },
  { name: "BuilderBoss", status: "online", role: "Builder", joinDate: "2021-08-05", discord: "Builder#0004" },
  { name: "EventMaster", status: "offline", role: "Event Manager", joinDate: "2022-01-12", discord: "Events#0005" },
  { name: "TechSupport", status: "online", role: "Developer", joinDate: "2020-11-30", discord: "Tech#0006" },
]

export default function StaffList() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "Owner":
        return <Crown className="h-4 w-4" />
      case "Admin":
        return <Shield className="h-4 w-4" />
      case "Moderator":
        return <Star className="h-4 w-4" />
      case "Developer":
        return <Code className="h-4 w-4" />
      case "Event Manager":
        return <Calendar className="h-4 w-4" />
      default:
        return <Users className="h-4 w-4" />
    }
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case "Owner":
        return "bg-red-500/20 text-red-400 border-red-500/50"
      case "Admin":
        return "bg-orange-500/20 text-orange-400 border-orange-500/50"
      case "Moderator":
        return "bg-blue-500/20 text-blue-400 border-blue-500/50"
      case "Builder":
        return "bg-green-500/20 text-green-400 border-green-500/50"
      case "Event Manager":
        return "bg-purple-500/20 text-purple-400 border-purple-500/50"
      case "Developer":
        return "bg-cyan-500/20 text-cyan-400 border-cyan-500/50"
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
          <Shield className="h-5 w-5 text-cyan-400" />
          <span>Staff Team</span>
          <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/50">
            {staff.filter((s) => s.status === "online").length} online
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 max-h-96 overflow-y-auto custom-scrollbar">
          {staff.map((member, index) => (
            <div
              key={member.name}
              className={`flex items-center justify-between p-3 bg-slate-700/50 rounded-lg border border-slate-600 hover:border-blue-500/30 transition-all duration-300 ${
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center space-x-3">
                <div
                  className={`w-3 h-3 rounded-full ${getStatusColor(member.status)} ${
                    member.status === "online" ? "animate-pulse" : ""
                  }`}
                ></div>
                <div className="w-8 h-8 bg-gradient-to-br from-slate-600 to-slate-700 rounded-lg flex items-center justify-center">
                  {getRoleIcon(member.role)}
                </div>
                <div>
                  <p className="text-white font-medium">{member.name}</p>
                  <p className="text-slate-400 text-sm">Since {member.joinDate}</p>
                </div>
              </div>
              <Badge className={getRoleColor(member.role)}>
                <span className="flex items-center space-x-1">
                  {getRoleIcon(member.role)}
                  <span>{member.role}</span>
                </span>
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

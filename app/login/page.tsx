"use client"

import type React from "react"

import { useState } from "react"
import Header from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { MessageSquare, Mail, Lock, User, Shield } from "lucide-react"

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [loginMethod, setLoginMethod] = useState<"discord" | "email">("discord")

  const handleDiscordLogin = async () => {
    setIsLoading(true)
    // Simulate Discord OAuth flow
    setTimeout(() => {
      setIsLoading(false)
      // Redirect to Discord OAuth
      window.location.href =
        "https://discord.com/api/oauth2/authorize?client_id=YOUR_CLIENT_ID&redirect_uri=YOUR_REDIRECT_URI&response_type=code&scope=identify%20email%20guilds"
    }, 1000)
  }

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // Simulate email login
    setTimeout(() => {
      setIsLoading(false)
      // Handle email login logic
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
      <Header />

      <div className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-white mb-4">
                Welcome to{" "}
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  CraftWorld
                </span>
              </h1>
              <p className="text-slate-400">Sign in to access your account and join the community</p>
            </div>

            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white text-center">Sign In</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Discord Login */}
                <div className="space-y-4">
                  <Button
                    onClick={handleDiscordLogin}
                    disabled={isLoading}
                    className="w-full bg-[#5865F2] hover:bg-[#4752C4] text-white py-3 text-lg font-semibold rounded-lg transition-all duration-300 transform hover:scale-105"
                  >
                    <MessageSquare className="mr-3 h-5 w-5" />
                    {isLoading ? "Connecting..." : "Continue with Discord"}
                  </Button>

                  <div className="text-center">
                    <p className="text-sm text-slate-400">
                      Recommended - Access all server features and Discord integration
                    </p>
                  </div>
                </div>

                <div className="relative">
                  <Separator className="bg-slate-600" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="bg-slate-800 px-3 text-slate-400 text-sm">or</span>
                  </div>
                </div>

                {/* Email Login Form */}
                <form onSubmit={handleEmailLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-slate-300">
                      Email
                    </Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        className="pl-10 bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 focus:border-blue-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-slate-300">
                      Password
                    </Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <Input
                        id="password"
                        type="password"
                        placeholder="Enter your password"
                        className="pl-10 bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 focus:border-blue-500"
                        required
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white py-3 text-lg font-semibold rounded-lg transition-all duration-300"
                  >
                    <User className="mr-2 h-4 w-4" />
                    {isLoading ? "Signing In..." : "Sign In"}
                  </Button>
                </form>

                <div className="text-center space-y-2">
                  <p className="text-sm text-slate-400">
                    Don't have an account?{" "}
                    <button className="text-blue-400 hover:text-blue-300 font-medium">Create one here</button>
                  </p>
                  <p className="text-sm text-slate-400">
                    <button className="text-blue-400 hover:text-blue-300 font-medium">Forgot your password?</button>
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Benefits Card */}
            <Card className="mt-8 bg-slate-800/30 border-slate-700 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="text-center mb-4">
                  <Shield className="h-8 w-8 text-cyan-400 mx-auto mb-2" />
                  <h3 className="text-lg font-semibold text-white">Why Create an Account?</h3>
                </div>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></div>
                    <span>Access to exclusive Discord channels</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></div>
                    <span>Participate in server events and competitions</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></div>
                    <span>Track your in-game statistics and achievements</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></div>
                    <span>Connect with other community members</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

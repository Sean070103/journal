"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Wallet, BookOpen, Clock, Shield, Users, TrendingUp, Zap, Globe, Lock, Sparkles } from 'lucide-react'
import Link from "next/link"

export default function HomePage() {
  const [isConnected, setIsConnected] = useState(false)

  const connectWallet = () => {
    // Simulate wallet connection
    setIsConnected(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <header className="border-b border-gray-700/50 bg-gray-900/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/25">
              <BookOpen className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Onchain Journal</h1>
              <p className="text-xs text-blue-400 font-medium">Powered by Base</p>
            </div>
          </div>
          {!isConnected ? (
            <Button onClick={connectWallet} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-medium shadow-lg shadow-blue-600/25 transition-all duration-200 hover:shadow-xl hover:shadow-blue-600/30">
              <Wallet className="h-4 w-4 mr-2" />
              Connect Wallet
            </Button>
          ) : (
            <div className="flex items-center gap-4">
              <Badge className="bg-emerald-900/50 text-emerald-300 border-emerald-700 px-3 py-1.5 rounded-full font-medium">
                <div className="w-2 h-2 bg-emerald-400 rounded-full mr-2 animate-pulse"></div>
                0x1234...5678
              </Badge>
              <Link href="/journal">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-medium shadow-lg shadow-blue-600/25">
                  Open Journal
                </Button>
              </Link>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-blue-900/30 text-blue-300 border border-blue-700/50 px-4 py-2 rounded-full text-sm font-medium mb-8 backdrop-blur-sm">
            <Zap className="h-4 w-4" />
            Built on Base Network
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            What Did I Do
            <span className="bg-gradient-to-r from-blue-400 to-blue-500 bg-clip-text text-transparent"> Today?</span>
          </h2>
          <p className="text-xl text-gray-300 mb-12 leading-relaxed max-w-3xl mx-auto">
            Your personal onchain diary for tracking expenses, events, trades, and memories. 
            Every entry is stored immutably on Base, creating your permanent digital legacy.
          </p>
          {!isConnected ? (
            <Button size="lg" onClick={connectWallet} className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white text-lg px-8 py-4 rounded-xl font-semibold shadow-xl shadow-blue-600/25 hover:shadow-2xl hover:shadow-blue-600/30 transition-all duration-300 hover:-translate-y-1">
              <Sparkles className="h-5 w-5 mr-2" />
              Get Started
            </Button>
          ) : (
            <Link href="/journal">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white text-lg px-8 py-4 rounded-xl font-semibold shadow-xl shadow-blue-600/25 hover:shadow-2xl hover:shadow-blue-600/30 transition-all duration-300 hover:-translate-y-1">
                Open My Journal
              </Button>
            </Link>
          )}
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h3 className="text-3xl font-bold text-white mb-4">Powerful Features</h3>
          <p className="text-lg text-gray-400">Everything you need for onchain journaling</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="border border-gray-700/50 shadow-2xl shadow-black/20 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 hover:-translate-y-2 bg-gray-800/50 backdrop-blur-sm hover:border-blue-500/30">
            <CardHeader className="pb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-blue-500/25">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <CardTitle className="text-xl font-bold text-white">Daily Entries</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-gray-300 leading-relaxed">
                Record your daily activities, from Web3 events to coffee purchases. Every moment matters in your onchain story.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border border-gray-700/50 shadow-2xl shadow-black/20 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 hover:-translate-y-2 bg-gray-800/50 backdrop-blur-sm hover:border-blue-500/30">
            <CardHeader className="pb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-cyan-500/25">
                <Globe className="h-6 w-6 text-white" />
              </div>
              <CardTitle className="text-xl font-bold text-white">Base Network</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-gray-300 leading-relaxed">
                Your entries are secured on Base, Coinbase's L2 solution. Fast, cheap, and permanent storage for your memories.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border border-gray-700/50 shadow-2xl shadow-black/20 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 hover:-translate-y-2 bg-gray-800/50 backdrop-blur-sm hover:border-blue-500/30">
            <CardHeader className="pb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-purple-500/25">
                <Clock className="h-6 w-6 text-white" />
              </div>
              <CardTitle className="text-xl font-bold text-white">Timestamped</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-gray-300 leading-relaxed">
                Every entry is automatically timestamped and cryptographically verified. Your digital timeline is immutable.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border border-gray-700/50 shadow-2xl shadow-black/20 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 hover:-translate-y-2 bg-gray-800/50 backdrop-blur-sm hover:border-blue-500/30">
            <CardHeader className="pb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-emerald-500/25">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
              <CardTitle className="text-xl font-bold text-white">Smart Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-gray-300 leading-relaxed">
                Organize with tags like #trade, #event, #expense, #school. Find patterns in your onchain behavior.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border border-gray-700/50 shadow-2xl shadow-black/20 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 hover:-translate-y-2 bg-gray-800/50 backdrop-blur-sm hover:border-blue-500/30">
            <CardHeader className="pb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-pink-500/25">
                <Lock className="h-6 w-6 text-white" />
              </div>
              <CardTitle className="text-xl font-bold text-white">Privacy Control</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-gray-300 leading-relaxed">
                Choose what's public or private. Share your wins, keep your secrets. You control your narrative.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border border-gray-700/50 shadow-2xl shadow-black/20 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 hover:-translate-y-2 bg-gray-800/50 backdrop-blur-sm hover:border-blue-500/30">
            <CardHeader className="pb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-indigo-500/25">
                <Users className="h-6 w-6 text-white" />
              </div>
              <CardTitle className="text-xl font-bold text-white">School Leaderboards</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-gray-300 leading-relaxed">
                Compete with your school community. Track engagement and build the most active onchain campus.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 border-t border-gray-700/50 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 25% 25%, #3b82f6 2px, transparent 2px)',
            backgroundSize: '60px 60px'
          }}></div>
        </div>
        <div className="container mx-auto px-6 text-center relative">
          <h3 className="text-4xl font-bold mb-6 text-white">Start Your Onchain Story</h3>
          <p className="text-gray-300 mb-10 max-w-2xl mx-auto text-lg leading-relaxed">
            Join thousands of users building their permanent digital legacy on Base. 
            Your memories, secured forever on the blockchain.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {!isConnected ? (
              <Button size="lg" onClick={connectWallet} className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-xl shadow-blue-600/25 hover:shadow-2xl hover:shadow-blue-600/30 transition-all duration-300 hover:-translate-y-1">
                <Wallet className="h-5 w-5 mr-2" />
                Connect Wallet & Begin
              </Button>
            ) : (
              <Link href="/journal">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-xl shadow-blue-600/25 hover:shadow-2xl hover:shadow-blue-600/30 transition-all duration-300 hover:-translate-y-1">
                  Open Journal
                </Button>
              </Link>
            )}
            <Link href="/leaderboard">
              <Button size="lg" variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white hover:border-blue-500 px-8 py-4 rounded-xl font-semibold text-lg backdrop-blur-sm transition-all duration-300">
                View Leaderboard
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

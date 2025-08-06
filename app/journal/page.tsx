"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BookOpen, Plus, Filter, Calendar, DollarSign, MapPin, TrendingUp, School, Eye, EyeOff, Clock, Zap, ExternalLink, Sparkles } from 'lucide-react'
import Link from "next/link"

interface JournalEntry {
  id: string
  content: string
  category: string
  amount?: string
  school?: string
  isPublic: boolean
  timestamp: Date
  txHash?: string
}

export default function JournalPage() {
  const [entries, setEntries] = useState<JournalEntry[]>([
    {
      id: "1",
      content: "Attended Web3 Philippines meetup at BGC. Amazing discussions about DeFi protocols and the future of onchain applications!",
      category: "event",
      school: "University of the Philippines",
      isPublic: true,
      timestamp: new Date("2024-01-15T18:30:00"),
      txHash: "0xabc123def456"
    },
    {
      id: "2",
      content: "Grabbed lunch at Jollibee with classmates after our blockchain development class",
      category: "expense",
      amount: "₱250",
      school: "University of the Philippines",
      isPublic: false,
      timestamp: new Date("2024-01-15T12:15:00"),
      txHash: "0xdef456ghi789"
    },
    {
      id: "3",
      content: "Successfully swapped 100 OP tokens for BASE on Uniswap. Bullish on Base ecosystem!",
      category: "trade",
      amount: "$45.50",
      school: "University of the Philippines",
      isPublic: true,
      timestamp: new Date("2024-01-15T09:45:00"),
      txHash: "0x789ghijkl012"
    }
  ])

  const [newEntry, setNewEntry] = useState({
    content: "",
    category: "",
    amount: "",
    school: "University of the Philippines",
    isPublic: true
  })

  const [filterCategory, setFilterCategory] = useState("all")

  const addEntry = () => {
    if (!newEntry.content || !newEntry.category) return

    const entry: JournalEntry = {
      id: Date.now().toString(),
      content: newEntry.content,
      category: newEntry.category,
      amount: newEntry.amount || undefined,
      school: newEntry.school,
      isPublic: newEntry.isPublic,
      timestamp: new Date(),
      txHash: `0x${Math.random().toString(16).substr(2, 12)}`
    }

    setEntries([entry, ...entries])
    setNewEntry({
      content: "",
      category: "",
      amount: "",
      school: "University of the Philippines",
      isPublic: true
    })
  }

  const filteredEntries = filterCategory === "all" 
    ? entries 
    : entries.filter(entry => entry.category === filterCategory)

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "expense": return <DollarSign className="h-4 w-4" />
      case "event": return <MapPin className="h-4 w-4" />
      case "trade": return <TrendingUp className="h-4 w-4" />
      case "school": return <School className="h-4 w-4" />
      default: return <BookOpen className="h-4 w-4" />
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "expense": return "bg-red-900/50 text-red-300 border-red-700/50"
      case "event": return "bg-blue-900/50 text-blue-300 border-blue-700/50"
      case "trade": return "bg-emerald-900/50 text-emerald-300 border-emerald-700/50"
      case "school": return "bg-purple-900/50 text-purple-300 border-purple-700/50"
      default: return "bg-gray-700/50 text-gray-300 border-gray-600/50"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <header className="border-b border-gray-700/50 bg-gray-900/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/25">
              <BookOpen className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Onchain Journal</h1>
              <p className="text-xs text-blue-400 font-medium">Powered by Base</p>
            </div>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/leaderboard">
              <Button variant="ghost" className="text-gray-300 hover:text-blue-400 hover:bg-gray-800 rounded-xl">
                Leaderboard
              </Button>
            </Link>
            <Badge className="bg-emerald-900/50 text-emerald-300 border-emerald-700 px-3 py-1.5 rounded-full font-medium">
              <div className="w-2 h-2 bg-emerald-400 rounded-full mr-2 animate-pulse"></div>
              0x1234...5678
            </Badge>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* New Entry Form */}
          <div className="lg:col-span-1">
            <Card className="border border-gray-700/50 shadow-2xl shadow-black/20 bg-gray-800/50 backdrop-blur-sm sticky top-24">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-xl font-bold text-white">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/25">
                    <Plus className="h-4 w-4 text-white" />
                  </div>
                  New Entry
                </CardTitle>
                <CardDescription className="text-gray-400">
                  What did you do today? Share your onchain story.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label htmlFor="content" className="text-sm font-semibold text-gray-300 mb-2 block">Entry</Label>
                  <Textarea
                    id="content"
                    placeholder="Describe what you did, spent, or traded..."
                    value={newEntry.content}
                    onChange={(e) => setNewEntry({...newEntry, content: e.target.value})}
                    className="border-gray-600 bg-gray-700/50 text-white placeholder:text-gray-400 focus:border-blue-500 focus:ring-blue-500 rounded-xl resize-none h-24"
                  />
                </div>

                <div>
                  <Label htmlFor="category" className="text-sm font-semibold text-gray-300 mb-2 block">Category</Label>
                  <Select value={newEntry.category} onValueChange={(value) => setNewEntry({...newEntry, category: value})}>
                    <SelectTrigger className="border-gray-600 bg-gray-700/50 text-white focus:border-blue-500 focus:ring-blue-500 rounded-xl">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border-gray-600 bg-gray-800 text-white">
                      <SelectItem value="expense" className="rounded-lg focus:bg-gray-700">💰 Expense</SelectItem>
                      <SelectItem value="event" className="rounded-lg focus:bg-gray-700">📍 Event</SelectItem>
                      <SelectItem value="trade" className="rounded-lg focus:bg-gray-700">📈 Trade</SelectItem>
                      <SelectItem value="school" className="rounded-lg focus:bg-gray-700">🏫 School</SelectItem>
                      <SelectItem value="other" className="rounded-lg focus:bg-gray-700">📝 Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {(newEntry.category === "expense" || newEntry.category === "trade") && (
                  <div>
                    <Label htmlFor="amount" className="text-sm font-semibold text-gray-300 mb-2 block">Amount</Label>
                    <Input
                      id="amount"
                      placeholder="₱200 or $45.50"
                      value={newEntry.amount}
                      onChange={(e) => setNewEntry({...newEntry, amount: e.target.value})}
                      className="border-gray-600 bg-gray-700/50 text-white placeholder:text-gray-400 focus:border-blue-500 focus:ring-blue-500 rounded-xl"
                    />
                  </div>
                )}

                <div>
                  <Label htmlFor="school" className="text-sm font-semibold text-gray-300 mb-2 block">School</Label>
                  <Input
                    id="school"
                    value={newEntry.school}
                    onChange={(e) => setNewEntry({...newEntry, school: e.target.value})}
                    className="border-gray-600 bg-gray-700/50 text-white placeholder:text-gray-400 focus:border-blue-500 focus:ring-blue-500 rounded-xl"
                  />
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-700/30 rounded-xl border border-gray-600/50">
                  <div className="flex items-center gap-3">
                    {newEntry.isPublic ? <Eye className="h-5 w-5 text-blue-400" /> : <EyeOff className="h-5 w-5 text-gray-500" />}
                    <div>
                      <Label htmlFor="public" className="text-sm font-semibold text-gray-300">
                        {newEntry.isPublic ? "Public Entry" : "Private Entry"}
                      </Label>
                      <p className="text-xs text-gray-500">
                        {newEntry.isPublic ? "Visible to everyone" : "Only visible to you"}
                      </p>
                    </div>
                  </div>
                  <Switch
                    id="public"
                    checked={newEntry.isPublic}
                    onCheckedChange={(checked) => setNewEntry({...newEntry, isPublic: checked})}
                    className="data-[state=checked]:bg-blue-600"
                  />
                </div>

                <Button 
                  onClick={addEntry} 
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-3 rounded-xl font-semibold shadow-lg shadow-blue-600/25 hover:shadow-xl hover:shadow-blue-600/30 transition-all duration-200" 
                  disabled={!newEntry.content || !newEntry.category}
                >
                  <Zap className="h-4 w-4 mr-2" />
                  Submit to Base
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Entries Timeline */}
          <div className="lg:col-span-2">
            <Card className="border border-gray-700/50 shadow-2xl shadow-black/20 bg-gray-800/50 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-xl font-bold text-white">
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-purple-500/25">
                      <Calendar className="h-4 w-4 text-white" />
                    </div>
                    Your Journal
                  </CardTitle>
                  <div className="flex items-center gap-3">
                    <Filter className="h-4 w-4 text-gray-400" />
                    <Select value={filterCategory} onValueChange={setFilterCategory}>
                      <SelectTrigger className="w-36 border-gray-600 bg-gray-700/50 text-white rounded-xl">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl border-gray-600 bg-gray-800 text-white">
                        <SelectItem value="all">All Entries</SelectItem>
                        <SelectItem value="expense">Expenses</SelectItem>
                        <SelectItem value="event">Events</SelectItem>
                        <SelectItem value="trade">Trades</SelectItem>
                        <SelectItem value="school">School</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {filteredEntries.map((entry, index) => (
                    <div key={entry.id} className="relative">
                      {index !== filteredEntries.length - 1 && (
                        <div className="absolute left-6 top-16 w-0.5 h-full bg-gradient-to-b from-blue-500/30 to-transparent"></div>
                      )}
                      <div className="bg-gray-800/80 border border-gray-700/50 rounded-2xl p-6 shadow-xl shadow-black/20 hover:shadow-2xl hover:shadow-blue-500/5 transition-all duration-300 relative hover:border-blue-500/30">
                        <div className="absolute -left-3 top-6 w-6 h-6 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full border-4 border-gray-800 shadow-lg shadow-blue-500/25"></div>
                        
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3 flex-wrap">
                            <Badge className={`${getCategoryColor(entry.category)} px-3 py-1.5 rounded-full font-medium border`}>
                              {getCategoryIcon(entry.category)}
                              <span className="ml-1 capitalize">{entry.category}</span>
                            </Badge>
                            {entry.amount && (
                              <Badge className="border-gray-600 bg-gray-700/50 text-gray-300 px-3 py-1.5 rounded-full font-medium">
                                {entry.amount}
                              </Badge>
                            )}
                            <Badge className={`px-3 py-1.5 rounded-full font-medium border ${entry.isPublic ? 'bg-emerald-900/50 text-emerald-300 border-emerald-700/50' : 'bg-gray-700/50 text-gray-400 border-gray-600/50'}`}>
                              {entry.isPublic ? <Eye className="h-3 w-3 mr-1" /> : <EyeOff className="h-3 w-3 mr-1" />}
                              {entry.isPublic ? "Public" : "Private"}
                            </Badge>
                          </div>
                          <div className="text-sm text-gray-400 flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            {entry.timestamp.toLocaleString()}
                          </div>
                        </div>
                        
                        <p className="text-gray-200 mb-4 leading-relaxed text-lg">{entry.content}</p>
                        
                        <div className="flex items-center justify-between pt-4 border-t border-gray-700/50">
                          <div className="flex items-center gap-2 text-sm text-gray-400">
                            <School className="h-4 w-4" />
                            {entry.school}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-blue-400 font-mono hover:text-blue-300 cursor-pointer transition-colors">
                            <span>TX: {entry.txHash}</span>
                            <ExternalLink className="h-3 w-3" />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

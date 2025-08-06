"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookOpen, Trophy, TrendingUp, Users, School, Crown, Medal, Award, Zap, Sparkles, Plus, Wallet, ChevronDown, Check, Shield } from 'lucide-react'
import Link from "next/link"
import { WagmiProviderWrapper } from "@/components/WagmiProvider"
import { useAccount, useConnect, useDisconnect, useWalletClient } from 'wagmi'
import { useState, useRef, useEffect } from 'react'

function LeaderboardContent() {
  const { address, isConnected, chainId } = useAccount();
  const { connect, connectors, isPending, error } = useConnect();
  const { disconnect } = useDisconnect();
  const { data: walletClient } = useWalletClient();
  const [showWalletOptions, setShowWalletOptions] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowWalletOptions(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const getRankBadge = (rank: number) => {
    switch (rank) {
      case 1: return (
        <Badge className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white px-4 py-2 rounded-xl font-bold shadow-lg shadow-yellow-500/25">
          <Crown className="h-4 w-4 mr-1" />
          #{rank}
        </Badge>
      )
      case 2: return (
        <Badge className="bg-gradient-to-r from-gray-400 to-gray-500 text-white px-4 py-2 rounded-xl font-bold shadow-lg shadow-gray-400/25">
          <Medal className="h-4 w-4 mr-1" />
          #{rank}
        </Badge>
      )
      case 3: return (
        <Badge className="bg-gradient-to-r from-amber-600 to-amber-700 text-white px-4 py-2 rounded-xl font-bold shadow-lg shadow-amber-600/25">
          <Award className="h-4 w-4 mr-1" />
          #{rank}
        </Badge>
      )
      default: return (
        <Badge className="border-gray-600 bg-gray-700/50 text-gray-300 px-4 py-2 rounded-xl font-semibold">
          #{rank}
        </Badge>
      )
    }
  }

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  const handleConnect = async (connector: any) => {
    try {
      await connect({ connector });
      setShowWalletOptions(false);
    } catch (error) {
      console.error('Failed to connect:', error);
    }
  };

  const getConnectorIcon = (connectorName: string) => {
    const name = connectorName.toLowerCase();
    switch (name) {
      case 'metamask':
        return '🦊';
      case 'phantom':
        return '👻';
      case 'bravewallet':
        return '🦁';
      case 'tokenpocket':
        return '💼';
      case 'coinbasewallet':
        return '🪙';
      case 'rainbow':
        return '🌈';
      case 'trust':
        return '🔒';
      case 'imtoken':
        return '📱';
      case 'coinbase wallet':
        return '🪙';
      case 'walletconnect':
        return '🔗';
      case 'safe':
        return '🛡️';
      default:
        return <Wallet className="h-4 w-4" />;
    }
  };

  const getConnectorDisplayName = (connectorName: string) => {
    const name = connectorName.toLowerCase();
    switch (name) {
      case 'metamask':
        return 'MetaMask';
      case 'phantom':
        return 'Phantom';
      case 'bravewallet':
        return 'Brave Wallet';
      case 'tokenpocket':
        return 'TokenPocket';
      case 'coinbasewallet':
        return 'Coinbase Wallet';
      case 'rainbow':
        return 'Rainbow';
      case 'trust':
        return 'Trust Wallet';
      case 'imtoken':
        return 'imToken';
      case 'coinbase wallet':
        return 'Coinbase Wallet';
      case 'walletconnect':
        return 'WalletConnect';
      case 'safe':
        return 'Safe Wallet';
      default:
        return connectorName;
    }
  };

  const getChainName = (chainId?: number) => {
    switch (chainId) {
      case 84532:
        return 'Base Sepolia';
      case 8453:
        return 'Base';
      case 1:
        return 'Ethereum';
      case 11155111:
        return 'Sepolia';
      default:
        return 'Unknown';
    }
  };

  const getChainColor = (chainId?: number) => {
    switch (chainId) {
      case 84532:
        return 'bg-blue-900/50 text-blue-300 border-blue-700';
      case 8453:
        return 'bg-blue-900/50 text-blue-300 border-blue-700';
      case 1:
        return 'bg-purple-900/50 text-purple-300 border-purple-700';
      case 11155111:
        return 'bg-orange-900/50 text-orange-300 border-orange-700';
      default:
        return 'bg-gray-900/50 text-gray-300 border-gray-700';
    }
  };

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
            <Link href="/journal">
              <Badge className="border-blue-600/50 bg-blue-900/30 text-blue-300 hover:bg-blue-800/50 px-3 py-1.5 rounded-full font-medium cursor-pointer transition-colors">
                My Journal
              </Badge>
            </Link>
            {!isConnected ? (
              <div className="relative" ref={dropdownRef}>
                <Badge
                  onClick={() => setShowWalletOptions(!showWalletOptions)}
                  className="bg-emerald-900/50 text-emerald-300 border-emerald-700 px-3 py-1.5 rounded-full font-medium hover:bg-emerald-800/50 transition-colors cursor-pointer inline-flex items-center gap-2"
                >
                  <Wallet className="h-3 w-3" />
                  Connect Wallet
                  <ChevronDown className={`h-3 w-3 transition-transform ${showWalletOptions ? 'rotate-180' : ''}`} />
                </Badge>
                
                {showWalletOptions && (
                  <div className="absolute right-0 top-full mt-2 w-80 bg-gray-800 border border-gray-700 rounded-xl shadow-2xl z-50 max-h-96 overflow-y-auto">
                    <div className="p-3">
                      <div className="text-sm text-gray-400 mb-3 px-2">Choose your wallet:</div>
                      {connectors.map((connector) => (
                        <button
                          key={connector.uid}
                          onClick={() => handleConnect(connector)}
                          disabled={isPending || !connector.ready}
                          className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-700 transition-colors flex items-center gap-3 text-gray-300 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {isPending ? (
                            <>
                              <div className="w-4 h-4 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin"></div>
                              Connecting...
                            </>
                          ) : (
                            <>
                              <span className="text-lg">{getConnectorIcon(connector.name)}</span>
                              <div className="flex-1">
                                <div className="font-medium">{getConnectorDisplayName(connector.name)}</div>
                                <div className="text-xs text-gray-500">
                                  {connector.ready ? 'Ready to connect' : 'Not installed'}
                                </div>
                              </div>
                              {connector.ready && <Check className="h-4 w-4 text-green-400" />}
                            </>
                          )}
                        </button>
                      ))}
                      {error && (
                        <div className="mt-2 p-2 bg-red-900/20 border border-red-700/50 rounded-lg text-red-300 text-sm">
                          {error.message}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Badge className="bg-emerald-900/50 text-emerald-300 border-emerald-700 px-3 py-1.5 rounded-full font-medium">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full mr-2 animate-pulse"></div>
                  {formatAddress(address!)}
                </Badge>
                <Badge className={`${getChainColor(chainId)} px-2 py-1 rounded-full text-xs`}>
                  {getChainName(chainId)}
                </Badge>
                <Badge
                  onClick={() => disconnect()}
                  className="bg-red-900/50 text-red-300 border-red-700 px-3 py-1.5 rounded-full font-medium hover:bg-red-800/50 transition-colors cursor-pointer"
                >
                  Disconnect
                </Badge>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-yellow-900/30 text-yellow-300 border border-yellow-700/50 px-4 py-2 rounded-full text-sm font-medium mb-6 backdrop-blur-sm">
            <Trophy className="h-4 w-4" />
            Community Leaderboard
          </div>
          <h2 className="text-4xl font-bold text-white mb-4 flex items-center justify-center gap-3">
            <Sparkles className="h-8 w-8 text-blue-400" />
            Top Performers
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Be the first to build your onchain legacy on Base
          </p>
        </div>

        <Tabs defaultValue="schools" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8 bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-2">
            <TabsTrigger value="schools" className="flex items-center gap-2 rounded-xl data-[state=active]:bg-blue-600 data-[state=active]:text-white font-semibold py-3 text-gray-300">
              <School className="h-4 w-4" />
              Schools
            </TabsTrigger>
            <TabsTrigger value="users" className="flex items-center gap-2 rounded-xl data-[state=active]:bg-blue-600 data-[state=active]:text-white font-semibold py-3 text-gray-300">
              <Users className="h-4 w-4" />
              Users
            </TabsTrigger>
          </TabsList>

          <TabsContent value="schools">
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gray-800/50 rounded-full flex items-center justify-center mx-auto mb-6">
                <School className="h-12 w-12 text-gray-500" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">No Schools Yet</h3>
              <p className="text-gray-400 mb-8 max-w-md mx-auto">
                Be the first school to join the leaderboard! Start journaling and earn tokens on Base.
              </p>
              <Link href="/wallet">
                <Badge className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-semibold cursor-pointer transition-colors inline-flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Start Journaling
                </Badge>
              </Link>
            </div>
          </TabsContent>

          <TabsContent value="users">
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gray-800/50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="h-12 w-12 text-gray-500" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">No Users Yet</h3>
              <p className="text-gray-400 mb-8 max-w-md mx-auto">
                Be the first user to appear on the leaderboard! Connect your wallet and start earning tokens.
              </p>
              {!isConnected ? (
                <div className="flex gap-2 justify-center flex-wrap">
                  {connectors.filter(c => c.ready).map((connector) => (
                    <Badge
                      key={connector.uid}
                      onClick={() => handleConnect(connector)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-semibold cursor-pointer transition-colors inline-flex items-center gap-2"
                    >
                      {isPending ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          Connecting...
                        </>
                      ) : (
                        <>
                          <span className="text-lg">{getConnectorIcon(connector.name)}</span>
                          {getConnectorDisplayName(connector.name)}
                        </>
                      )}
                    </Badge>
                  ))}
                </div>
              ) : (
                <Link href="/wallet">
                  <Badge className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-semibold cursor-pointer transition-colors inline-flex items-center gap-2">
                    <Plus className="h-4 w-4" />
                    Start Journaling
                  </Badge>
                </Link>
              )}
            </div>
          </TabsContent>
        </Tabs>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <Card className="border border-gray-700/50 shadow-2xl shadow-black/20 bg-gradient-to-br from-blue-600 to-blue-700 text-white">
            <CardHeader className="pb-4">
              <CardTitle className="text-sm font-medium text-blue-100">Total Entries</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold mb-2">0</div>
              <p className="text-sm text-blue-100 flex items-center gap-1">
                <TrendingUp className="h-4 w-4" />
                Ready to grow
              </p>
            </CardContent>
          </Card>

          <Card className="border border-gray-700/50 shadow-2xl shadow-black/20 bg-gradient-to-br from-emerald-600 to-emerald-700 text-white">
            <CardHeader className="pb-4">
              <CardTitle className="text-sm font-medium text-emerald-100">Active Schools</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold mb-2">0</div>
              <p className="text-sm text-emerald-100 flex items-center gap-1">
                <School className="h-4 w-4" />
                Waiting for first school
              </p>
            </CardContent>
          </Card>

          <Card className="border border-gray-700/50 shadow-2xl shadow-black/20 bg-gradient-to-br from-purple-600 to-purple-700 text-white">
            <CardHeader className="pb-4">
              <CardTitle className="text-sm font-medium text-purple-100">Daily Active Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold mb-2">0</div>
              <p className="text-sm text-purple-100 flex items-center gap-1">
                <Zap className="h-4 w-4" />
                Ready for first user
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 rounded-2xl p-8 backdrop-blur-sm">
            <h3 className="text-2xl font-bold text-white mb-4">Ready to Start Your Journey?</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Connect your wallet, start journaling, and be the first to earn JRNL tokens on Base. 
              Build your onchain legacy and inspire others to join the community.
            </p>
            <div className="flex gap-4 justify-center">
              {!isConnected ? (
                <div className="flex gap-2 flex-wrap justify-center">
                  {connectors.filter(c => c.ready).map((connector) => (
                    <Badge
                      key={connector.uid}
                      onClick={() => handleConnect(connector)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-semibold cursor-pointer transition-colors"
                    >
                      {isPending ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                          Connecting...
                        </>
                      ) : (
                        <>
                          <span className="text-lg mr-2">{getConnectorIcon(connector.name)}</span>
                          {getConnectorDisplayName(connector.name)}
                        </>
                      )}
                    </Badge>
                  ))}
                </div>
              ) : (
                <>
                  <Link href="/wallet">
                    <Badge className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-semibold cursor-pointer transition-colors">
                      Connect Wallet
                    </Badge>
                  </Link>
                  <Link href="/journal">
                    <Badge className="border-blue-600/50 bg-blue-900/30 text-blue-300 hover:bg-blue-800/50 px-6 py-3 rounded-full font-semibold cursor-pointer transition-colors">
                      Start Journaling
                    </Badge>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function LeaderboardPage() {
  return (
    <WagmiProviderWrapper>
      <LeaderboardContent />
    </WagmiProviderWrapper>
  )
}

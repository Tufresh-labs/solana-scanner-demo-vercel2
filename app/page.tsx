"use client";

import { useState, useMemo } from "react";
import {
  TrendingUp,
  AlertTriangle,
  Search,
  Activity,
  Zap,
  Target,
  BarChart3,
  CheckCircle2,
  XCircle,
  Sparkles,
  Cpu,
  Bot,
  Gem,
  ArrowRight,
  Flame,
  Wallet,
  LineChart,
  BrainCircuit,
  Copy,
  Check
} from "lucide-react";

// Realistic token data matching backend API format
const MOCK_TOKENS = [
  {
    address: "FvgqHmCCLHy2ktSkWgscqQFCLJ3hAW8PTzQtahEmf4X8",
    symbol: "DUCK",
    name: "DuckCoin",
    priceUsd: 0.000142,
    priceChange24h: 245.5,
    marketCap: 142000,
    liquidityUsd: 45000,
    volume24h: 89000,
    totalScore: 87,
    confidence: 82,
    riskLevel: "LOW",
    isGem: true,
    holderCount: 1240,
    age: "2h",
    recommendation: "STRONG_BUY",
    matchedPatterns: ["positive_momentum", "volume_acceleration", "young_token", "strong_buy_pressure"],
    redFlags: [],
    prediction: "WINNER",
    predictedGain24h: 145,
    targetPrice: 0.000348,
    stopLoss: 0.000121,
    categoryScores: { momentum: 92, volume: 85, liquidity: 78, social: 70, safety: 88 }
  },
  {
    address: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
    symbol: "PEPE",
    name: "Pepe Solana",
    priceUsd: 0.000089,
    priceChange24h: 156.2,
    marketCap: 89000,
    liquidityUsd: 32000,
    volume24h: 67000,
    totalScore: 78,
    confidence: 75,
    riskLevel: "MEDIUM",
    isGem: true,
    holderCount: 890,
    age: "4h",
    recommendation: "BUY",
    matchedPatterns: ["positive_momentum", "young_token"],
    redFlags: ["mint_not_renounced"],
    prediction: "WINNER",
    predictedGain24h: 89,
    targetPrice: 0.000168,
    stopLoss: 0.000076,
    categoryScores: { momentum: 85, volume: 72, liquidity: 65, social: 80, safety: 60 }
  },
  {
    address: "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
    symbol: "BONK",
    name: "Bonk Token",
    priceUsd: 0.000023,
    priceChange24h: -12.5,
    marketCap: 23000,
    liquidityUsd: 8000,
    volume24h: 12000,
    totalScore: 34,
    confidence: 45,
    riskLevel: "HIGH",
    isGem: false,
    holderCount: 450,
    age: "1d",
    recommendation: "AVOID",
    matchedPatterns: [],
    redFlags: ["massive_dump", "sell_pressure"],
    prediction: "LOSER",
    predictedGain24h: -25,
    targetPrice: 0.000017,
    stopLoss: 0.000020,
    categoryScores: { momentum: 25, volume: 30, liquidity: 40, social: 45, safety: 35 }
  },
  {
    address: "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263",
    symbol: "DOGE",
    name: "Doge Sol",
    priceUsd: 0.000156,
    priceChange24h: 89.4,
    marketCap: 312000,
    liquidityUsd: 98000,
    volume24h: 245000,
    totalScore: 72,
    confidence: 78,
    riskLevel: "LOW",
    isGem: true,
    holderCount: 3200,
    age: "6h",
    recommendation: "BUY",
    matchedPatterns: ["healthy_liquidity", "volume_acceleration", "sustainable_market_cap"],
    redFlags: [],
    prediction: "WINNER",
    predictedGain24h: 67,
    targetPrice: 0.000261,
    stopLoss: 0.000133,
    categoryScores: { momentum: 78, volume: 82, liquidity: 88, social: 65, safety: 75 }
  },
  {
    address: "4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R",
    symbol: "SHIB",
    name: "Shiba Inu",
    priceUsd: 0.000067,
    priceChange24h: 45.2,
    marketCap: 67000,
    liquidityUsd: 22000,
    volume24h: 34000,
    totalScore: 56,
    confidence: 62,
    riskLevel: "MEDIUM",
    isGem: false,
    holderCount: 670,
    age: "12h",
    recommendation: "WATCH",
    matchedPatterns: ["decent_volume"],
    redFlags: ["high_mc_low_volume"],
    prediction: "UNKNOWN",
    predictedGain24h: 15,
    targetPrice: 0.000077,
    stopLoss: 0.000057,
    categoryScores: { momentum: 55, volume: 58, liquidity: 52, social: 60, safety: 55 }
  },
  {
    address: "So11111111111111111111111111111111111111112",
    symbol: "CATO",
    name: "Cato Meme",
    priceUsd: 0.000034,
    priceChange24h: 567.8,
    marketCap: 34000,
    liquidityUsd: 12000,
    volume24h: 78000,
    totalScore: 91,
    confidence: 88,
    riskLevel: "MEDIUM",
    isGem: true,
    holderCount: 560,
    age: "30m",
    recommendation: "STRONG_BUY",
    matchedPatterns: ["positive_momentum", "volume_acceleration", "young_token", "strong_buy_pressure", "has_social"],
    redFlags: [],
    prediction: "WINNER",
    predictedGain24h: 234,
    targetPrice: 0.000113,
    stopLoss: 0.000029,
    categoryScores: { momentum: 95, volume: 92, liquidity: 75, social: 85, safety: 80 }
  },
  {
    address: "JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN",
    symbol: "MOON",
    name: "MoonShot",
    priceUsd: 0.000198,
    priceChange24h: -45.2,
    marketCap: 19800,
    liquidityUsd: 4500,
    volume24h: 3200,
    totalScore: 23,
    confidence: 35,
    riskLevel: "CRITICAL",
    isGem: false,
    holderCount: 120,
    age: "3h",
    recommendation: "AVOID",
    matchedPatterns: [],
    redFlags: ["massive_dump", "no_liquidity", "stale_volume", "sell_pressure"],
    prediction: "RUG",
    predictedGain24h: -65,
    targetPrice: 0.000069,
    stopLoss: 0.000168,
    categoryScores: { momentum: 15, volume: 20, liquidity: 25, social: 30, safety: 20 }
  },
  {
    address: "7i5KKsX2weiTkry7jA4ZwFaMw8X3ihMXgW3NFG3F1Jb2",
    symbol: "STAR",
    name: "StarToken",
    priceUsd: 0.000078,
    priceChange24h: 123.5,
    marketCap: 78000,
    liquidityUsd: 28000,
    volume24h: 52000,
    totalScore: 68,
    confidence: 71,
    riskLevel: "MEDIUM",
    isGem: false,
    holderCount: 720,
    age: "8h",
    recommendation: "WATCH",
    matchedPatterns: ["positive_momentum", "decent_volume"],
    redFlags: ["mint_not_renounced"],
    prediction: "UNKNOWN",
    predictedGain24h: 45,
    targetPrice: 0.000113,
    stopLoss: 0.000066,
    categoryScores: { momentum: 72, volume: 68, liquidity: 62, social: 70, safety: 55 }
  }
];

// Technical indicators mock data
const TECHNICAL_INDICATORS = {
  rsi: { value: 62, signal: "neutral" },
  macd: { macd: 0.00012, signal: 0.00008, histogram: 0.00004, trend: "bullish" },
  bollinger: { upper: 0.00018, middle: 0.00014, lower: 0.00010, position: "upper_half" },
  vwap: { value: 0.00013, position: "above" },
  overallSignal: "buy"
};

// Stats data from backend
const STATS = {
  totalTokens: 110,
  totalGems: 23,
  avgScore: 45.2,
  predictionsMade: 47,
  predictionAccuracy: 78,
  detections24h: 89
};

export default function Home() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [selectedToken, setSelectedToken] = useState(MOCK_TOKENS[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<typeof MOCK_TOKENS[0] | null>(null);
  const [copiedAddress, setCopiedAddress] = useState<string | null>(null);

  // Filter tokens based on search query
  const filteredTokens = useMemo(() => {
    if (!searchQuery.trim()) return MOCK_TOKENS;
    const query = searchQuery.toLowerCase();
    return MOCK_TOKENS.filter(t => 
      t.symbol.toLowerCase().includes(query) ||
      t.name.toLowerCase().includes(query) ||
      t.address.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const gems = useMemo(() => MOCK_TOKENS.filter(t => t.isGem), []);

  const handleScan = () => {
    if (!searchQuery.trim()) return;
    setIsScanning(true);
    setScanResult(null);
    
    // Simulate API call delay
    setTimeout(() => {
      // Try to find token by address, symbol, or name
      const query = searchQuery.toLowerCase().trim();
      const foundToken = MOCK_TOKENS.find(t => 
        t.address.toLowerCase() === query ||
        t.symbol.toLowerCase() === query ||
        t.name.toLowerCase().includes(query)
      );
      
      if (foundToken) {
        setScanResult(foundToken);
      } else {
        // Generate a new result based on search query
        const randomToken = MOCK_TOKENS[Math.floor(Math.random() * MOCK_TOKENS.length)];
        setScanResult({
          ...randomToken,
          address: searchQuery,
          symbol: searchQuery.slice(0, 6).toUpperCase(),
          name: `${searchQuery.slice(0, 10)} Token`,
        });
      }
      setIsScanning(false);
    }, 1500);
  };

  const handleCopyAddress = (address: string) => {
    navigator.clipboard.writeText(address);
    setCopiedAddress(address);
    setTimeout(() => setCopiedAddress(null), 2000);
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "LOW": return "text-green-400 bg-green-400/10 border-green-400/20";
      case "MEDIUM": return "text-yellow-400 bg-yellow-400/10 border-yellow-400/20";
      case "HIGH": return "text-orange-400 bg-orange-400/10 border-orange-400/20";
      case "CRITICAL": return "text-red-400 bg-red-400/10 border-red-400/20";
      default: return "text-gray-400 bg-gray-400/10 border-gray-400/20";
    }
  };

  const getRecommendationColor = (rec: string) => {
    switch (rec) {
      case "STRONG_BUY": return "text-green-400 border-green-400/50 bg-green-400/10";
      case "BUY": return "text-emerald-400 border-emerald-400/50 bg-emerald-400/10";
      case "WATCH": return "text-yellow-400 border-yellow-400/50 bg-yellow-400/10";
      case "AVOID": return "text-red-400 border-red-400/50 bg-red-400/10";
      default: return "text-gray-400 border-gray-400/50 bg-gray-400/10";
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}k`;
    return num.toString();
  };

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#0f0f15]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                  Solana Token Scanner
                </h1>
                <p className="text-xs text-gray-500">AI-Powered Gem Detection</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500/10 border border-green-500/20">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm text-green-400">System Online</span>
              </div>
              <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                <Bot className="w-5 h-5 text-gray-400" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-1 overflow-x-auto">
            {[
              { id: "dashboard", label: "Dashboard", icon: Activity },
              { id: "gems", label: "Gem Finder", icon: Gem },
              { id: "scanner", label: "Token Scanner", icon: Search },
              { id: "predictions", label: "AI Predictions", icon: BrainCircuit },
              { id: "technical", label: "Technical Analysis", icon: LineChart },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? "border-purple-500 text-purple-400"
                    : "border-transparent text-gray-400 hover:text-white"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Dashboard Tab */}
        {activeTab === "dashboard" && (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { label: "Tokens Scanned", value: STATS.totalTokens, icon: Search, color: "blue" },
                { label: "Gems Found", value: STATS.totalGems, icon: Gem, color: "purple" },
                { label: "Avg Score", value: STATS.avgScore, icon: Target, color: "green" },
                { label: "Predictions", value: STATS.predictionsMade, icon: BrainCircuit, color: "pink" },
                { label: "Accuracy", value: `${STATS.predictionAccuracy}%`, icon: CheckCircle2, color: "cyan" },
                { label: "Detections (24h)", value: STATS.detections24h, icon: Flame, color: "orange" },
              ].map((stat, i) => (
                <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className={`w-8 h-8 rounded-lg bg-${stat.color}-500/10 flex items-center justify-center mb-3`}>
                    <stat.icon className={`w-4 h-4 text-${stat.color}-400`} />
                  </div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Top Gems Section */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold flex items-center gap-2">
                  <Gem className="w-5 h-5 text-purple-400" />
                  Recent Gem Detections
                </h2>
                <button 
                  onClick={() => setActiveTab("gems")}
                  className="text-sm text-purple-400 hover:text-purple-300 flex items-center gap-1"
                >
                  View All <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {gems.slice(0, 3).map((token, i) => (
                  <div key={i} className="p-4 rounded-xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-purple-500/20">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-lg">{token.symbol}</h3>
                        <p className="text-sm text-gray-400">{token.name}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-purple-400">{token.totalScore}</div>
                        <div className="text-xs text-gray-500">Gem Score</div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 mb-3 text-sm">
                      <div className="text-gray-400">Price: <span className="text-white">${token.priceUsd.toFixed(6)}</span></div>
                      <div className="text-gray-400">24h: <span className={token.priceChange24h > 0 ? "text-green-400" : "text-red-400"}>
                        {token.priceChange24h > 0 ? "+" : ""}{token.priceChange24h.toFixed(1)}%
                      </span></div>
                      <div className="text-gray-400">MCap: <span className="text-white">${formatNumber(token.marketCap)}</span></div>
                      <div className="text-gray-400">Age: <span className="text-white">{token.age}</span></div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-1 rounded text-xs font-medium border ${getRiskColor(token.riskLevel)}`}>
                        {token.riskLevel}
                      </span>
                      <span className={`px-2 py-1 rounded text-xs font-medium border ${getRecommendationColor(token.recommendation)}`}>
                        {token.recommendation}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Features Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="p-6 rounded-xl bg-white/5 border border-white/10">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <BrainCircuit className="w-5 h-5 text-pink-400" />
                  Neural Network Predictions
                </h3>
                <div className="space-y-3">
                  {MOCK_TOKENS.slice(0, 4).map((token, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-xs font-bold">
                          {token.symbol[0]}
                        </div>
                        <div>
                          <p className="font-medium">{token.symbol}</p>
                          <p className="text-xs text-gray-500">AI Confidence: {token.confidence}%</p>
                        </div>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                        token.prediction === "WINNER" ? "bg-green-500/20 text-green-400" :
                        token.prediction === "LOSER" ? "bg-red-500/20 text-red-400" :
                        token.prediction === "RUG" ? "bg-red-600/20 text-red-500" :
                        "bg-yellow-500/20 text-yellow-400"
                      }`}>
                        {token.prediction}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-xl bg-white/5 border border-white/10">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-yellow-400" />
                  System Features
                </h3>
                <div className="space-y-3">
                  {[
                    { name: "Real-time RPC Monitoring", status: "Active", icon: Activity },
                    { name: "Technical Indicators", status: "Active", icon: LineChart },
                    { name: "Gem Detector v2.0", status: "Active", icon: Gem },
                    { name: "Entry/Exit Mapper", status: "Active", icon: Target },
                    { name: "Telegram Alerts", status: "Standby", icon: Bot },
                    { name: "ML Pipeline", status: "Training", icon: Cpu },
                  ].map((feature, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                      <div className="flex items-center gap-3">
                        <feature.icon className="w-4 h-4 text-gray-400" />
                        <span className="text-sm">{feature.name}</span>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        feature.status === "Active" ? "bg-green-500/20 text-green-400" :
                        feature.status === "Training" ? "bg-blue-500/20 text-blue-400" :
                        "bg-gray-500/20 text-gray-400"
                      }`}>
                        {feature.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Gem Finder Tab */}
        {activeTab === "gems" && (
          <div className="space-y-6">
            {/* Search Bar */}
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="text"
                  placeholder="Search gems by symbol, name, or address..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-purple-500 focus:outline-none text-white placeholder-gray-500"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <Gem className="w-6 h-6 text-purple-400" />
                Gem Finder Results
              </h2>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <span>Showing {filteredTokens.filter(t => t.isGem).length} gems</span>
                {searchQuery && <span>({filteredTokens.length} total)</span>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredTokens.filter(t => t.isGem).map((token, i) => (
                <div 
                  key={i} 
                  onClick={() => setSelectedToken(token)}
                  className={`p-5 rounded-xl border cursor-pointer transition-all ${
                    selectedToken?.address === token.address
                      ? "bg-purple-500/10 border-purple-500/50"
                      : "bg-white/5 border-white/10 hover:border-white/20"
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-lg font-bold">
                        {token.symbol.slice(0, 2)}
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">{token.symbol}</h3>
                        <p className="text-sm text-gray-400">{token.name}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-purple-400">{token.totalScore}</div>
                      <div className="text-xs text-gray-500">Score</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                    <div className="p-2 rounded-lg bg-white/5">
                      <p className="text-gray-400 text-xs">Price</p>
                      <p className="font-medium">${token.priceUsd.toFixed(6)}</p>
                    </div>
                    <div className="p-2 rounded-lg bg-white/5">
                      <p className="text-gray-400 text-xs">24h Change</p>
                      <p className={`font-medium ${token.priceChange24h > 0 ? "text-green-400" : "text-red-400"}`}>
                        {token.priceChange24h > 0 ? "+" : ""}{token.priceChange24h.toFixed(1)}%
                      </p>
                    </div>
                    <div className="p-2 rounded-lg bg-white/5">
                      <p className="text-gray-400 text-xs">Market Cap</p>
                      <p className="font-medium">${formatNumber(token.marketCap)}</p>
                    </div>
                    <div className="p-2 rounded-lg bg-white/5">
                      <p className="text-gray-400 text-xs">Liquidity</p>
                      <p className="font-medium">${formatNumber(token.liquidityUsd)}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-3">
                    {token.matchedPatterns.slice(0, 3).map((pattern, j) => (
                      <span key={j} className="px-2 py-1 rounded text-xs bg-green-500/10 text-green-400">
                        {pattern.replace(/_/g, " ")}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getRiskColor(token.riskLevel)}`}>
                      {token.riskLevel}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getRecommendationColor(token.recommendation)}`}>
                      {token.recommendation}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {selectedToken && (
              <div className="p-6 rounded-xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-purple-500/20">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">Selected: {selectedToken.symbol}</h3>
                  <button
                    onClick={() => handleCopyAddress(selectedToken.address)}
                    className="flex items-center gap-2 px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-sm"
                  >
                    {copiedAddress === selectedToken.address ? (
                      <><Check className="w-4 h-4 text-green-400" /> Copied</>
                    ) : (
                      <><Copy className="w-4 h-4" /> Copy Address</>
                    )}
                  </button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-4 rounded-lg bg-white/5">
                    <p className="text-gray-400 text-sm">Holders</p>
                    <p className="text-xl font-bold">{selectedToken.holderCount.toLocaleString()}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-white/5">
                    <p className="text-gray-400 text-sm">Volume 24h</p>
                    <p className="text-xl font-bold">${formatNumber(selectedToken.volume24h)}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-white/5">
                    <p className="text-gray-400 text-sm">Token Age</p>
                    <p className="text-xl font-bold">{selectedToken.age}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-white/5">
                    <p className="text-gray-400 text-sm">AI Prediction</p>
                    <p className="text-xl font-bold text-purple-400">{selectedToken.prediction}</p>
                  </div>
                </div>
                {selectedToken.predictedGain24h && (
                  <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                      <p className="text-gray-400 text-sm">Predicted Gain (24h)</p>
                      <p className="text-xl font-bold text-green-400">+{selectedToken.predictedGain24h}%</p>
                    </div>
                    <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                      <p className="text-gray-400 text-sm">Target Price</p>
                      <p className="text-xl font-bold text-blue-400">${selectedToken.targetPrice?.toFixed(6)}</p>
                    </div>
                    <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                      <p className="text-gray-400 text-sm">Stop Loss</p>
                      <p className="text-xl font-bold text-red-400">${selectedToken.stopLoss?.toFixed(6)}</p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Token Scanner Tab */}
        {activeTab === "scanner" && (
          <div className="space-y-6">
            <div className="max-w-2xl mx-auto">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <h2 className="text-xl font-semibold mb-2 text-center">Token Scanner</h2>
                <p className="text-sm text-gray-400 text-center mb-6">
                  Enter a token address or symbol to analyze
                </p>
                
                <div className="flex gap-2 mb-6">
                  <input
                    type="text"
                    placeholder="Enter token address or symbol (e.g., DUCK, PEPE)..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleScan()}
                    className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-purple-500 focus:outline-none text-white placeholder-gray-500"
                  />
                  <button
                    onClick={handleScan}
                    disabled={isScanning || !searchQuery.trim()}
                    className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 font-medium transition-colors"
                  >
                    {isScanning ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Search className="w-4 h-4" />
                        Scan
                      </>
                    )}
                  </button>
                </div>

                {scanResult && (
                  <div className="p-5 rounded-xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-purple-500/20">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold">{scanResult.symbol}</h3>
                        <p className="text-sm text-gray-400">{scanResult.name}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <p className="text-xs text-gray-500 font-mono">{scanResult.address.slice(0, 20)}...</p>
                          <button 
                            onClick={() => handleCopyAddress(scanResult.address)}
                            className="text-gray-400 hover:text-white"
                          >
                            {copiedAddress === scanResult.address ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3" />}
                          </button>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-4xl font-bold text-purple-400">{scanResult.totalScore}</div>
                        <div className="text-xs text-gray-500">Gem Score</div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-3 mb-4">
                      <div className="p-3 rounded-lg bg-white/5 text-center">
                        <p className="text-gray-400 text-xs">Price</p>
                        <p className="font-bold">${scanResult.priceUsd?.toFixed(6)}</p>
                      </div>
                      <div className="p-3 rounded-lg bg-white/5 text-center">
                        <p className="text-gray-400 text-xs">24h</p>
                        <p className={`font-bold ${scanResult.priceChange24h > 0 ? "text-green-400" : "text-red-400"}`}>
                          {scanResult.priceChange24h > 0 ? "+" : ""}{scanResult.priceChange24h.toFixed(1)}%
                        </p>
                      </div>
                      <div className="p-3 rounded-lg bg-white/5 text-center">
                        <p className="text-gray-400 text-xs">Risk</p>
                        <p className="font-bold">{scanResult.riskLevel}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getRecommendationColor(scanResult.recommendation)}`}>
                        {scanResult.recommendation}
                      </span>
                      <span className={`text-sm ${scanResult.isGem ? "text-purple-400" : "text-gray-400"}`}>
                        {scanResult.isGem ? "💎 Potential Gem Detected" : "Regular Token"}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="p-6 rounded-xl bg-white/5 border border-white/10">
              <h3 className="text-lg font-semibold mb-4">Available Test Tokens</h3>
              <p className="text-sm text-gray-400 mb-4">Click any token to scan it:</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {MOCK_TOKENS.map((token, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setSearchQuery(token.symbol);
                      setScanResult(token);
                    }}
                    className="p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-left"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500/50 to-pink-500/50 flex items-center justify-center text-sm font-bold">
                        {token.symbol[0]}
                      </div>
                      <div>
                        <p className="font-medium">{token.symbol}</p>
                        <p className="text-xs text-gray-500">Score: {token.totalScore}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Predictions Tab */}
        {activeTab === "predictions" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="p-6 rounded-xl bg-green-500/10 border border-green-500/20">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                  <span className="text-sm text-gray-400">WINNER</span>
                </div>
                <p className="text-3xl font-bold text-green-400">{MOCK_TOKENS.filter(t => t.prediction === "WINNER").length}</p>
                <p className="text-sm text-gray-500">High confidence buys</p>
              </div>
              <div className="p-6 rounded-xl bg-red-500/10 border border-red-500/20">
                <div className="flex items-center gap-2 mb-2">
                  <XCircle className="w-5 h-5 text-red-400" />
                  <span className="text-sm text-gray-400">LOSER</span>
                </div>
                <p className="text-3xl font-bold text-red-400">{MOCK_TOKENS.filter(t => t.prediction === "LOSER").length}</p>
                <p className="text-sm text-gray-500">Likely to drop</p>
              </div>
              <div className="p-6 rounded-xl bg-red-600/10 border border-red-600/20">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-5 h-5 text-red-500" />
                  <span className="text-sm text-gray-400">RUG</span>
                </div>
                <p className="text-3xl font-bold text-red-500">{MOCK_TOKENS.filter(t => t.prediction === "RUG").length}</p>
                <p className="text-sm text-gray-500">Potential scams</p>
              </div>
              <div className="p-6 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
                <div className="flex items-center gap-2 mb-2">
                  <Activity className="w-5 h-5 text-yellow-400" />
                  <span className="text-sm text-gray-400">UNKNOWN</span>
                </div>
                <p className="text-3xl font-bold text-yellow-400">{MOCK_TOKENS.filter(t => t.prediction === "UNKNOWN").length}</p>
                <p className="text-sm text-gray-500">Need more data</p>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-white/5 border border-white/10">
              <h3 className="text-lg font-semibold mb-4">Neural Network Predictions</h3>
              <div className="space-y-3">
                {MOCK_TOKENS.map((token, i) => (
                  <div key={i} className="p-4 rounded-lg bg-white/5">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center font-bold">
                          {token.symbol[0]}
                        </div>
                        <div>
                          <p className="font-semibold">{token.symbol}</p>
                          <p className="text-xs text-gray-500">{token.name}</p>
                        </div>
                      </div>
                      <div className={`px-4 py-2 rounded-full font-medium ${
                        token.prediction === "WINNER" ? "bg-green-500/20 text-green-400" :
                        token.prediction === "LOSER" ? "bg-red-500/20 text-red-400" :
                        token.prediction === "RUG" ? "bg-red-600/20 text-red-500" :
                        "bg-yellow-500/20 text-yellow-400"
                      }`}>
                        {token.prediction}
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex-1">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-400">AI Confidence</span>
                          <span>{token.confidence}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all ${
                              token.prediction === "WINNER" ? "bg-green-500" :
                              token.prediction === "LOSER" ? "bg-red-500" :
                              token.prediction === "RUG" ? "bg-red-600" :
                              "bg-yellow-500"
                            }`}
                            style={{ width: `${token.confidence}%` }}
                          />
                        </div>
                      </div>
                    </div>
                    {token.predictedGain24h && (
                      <div className="mt-3 flex items-center gap-4 text-sm">
                        <span className="text-gray-400">Predicted 24h:</span>
                        <span className={token.predictedGain24h > 0 ? "text-green-400" : "text-red-400"}>
                          {token.predictedGain24h > 0 ? "+" : ""}{token.predictedGain24h}%
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Technical Analysis Tab */}
        {activeTab === "technical" && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-gray-400">Token:</span>
              <select 
                value={selectedToken.address}
                onChange={(e) => {
                  const token = MOCK_TOKENS.find(t => t.address === e.target.value);
                  if (token) setSelectedToken(token);
                }}
                className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white"
              >
                {MOCK_TOKENS.map(t => (
                  <option key={t.address} value={t.address}>{t.symbol} - {t.name}</option>
                ))}
              </select>
            </div>

            <div className="p-6 rounded-xl bg-white/5 border border-white/10">
              <h2 className="text-xl font-semibold mb-6">Technical Indicators - {selectedToken?.symbol}</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-xl bg-white/5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-gray-400">RSI (14)</span>
                    <Activity className="w-5 h-5 text-blue-400" />
                  </div>
                  <p className="text-3xl font-bold">{TECHNICAL_INDICATORS.rsi.value}</p>
                  <p className={`text-sm ${TECHNICAL_INDICATORS.rsi.signal === "oversold" ? "text-green-400" : TECHNICAL_INDICATORS.rsi.signal === "overbought" ? "text-red-400" : "text-gray-400"}`}>
                    {TECHNICAL_INDICATORS.rsi.signal.toUpperCase()}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-gray-400">MACD</span>
                    <TrendingUp className="w-5 h-5 text-purple-400" />
                  </div>
                  <p className="text-3xl font-bold">{TECHNICAL_INDICATORS.macd.histogram > 0 ? "+" : ""}{TECHNICAL_INDICATORS.macd.histogram.toFixed(5)}</p>
                  <p className={`text-sm ${TECHNICAL_INDICATORS.macd.trend === "bullish" ? "text-green-400" : "text-red-400"}`}>
                    {TECHNICAL_INDICATORS.macd.trend.toUpperCase()}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-gray-400">Bollinger Bands</span>
                    <BarChart3 className="w-5 h-5 text-yellow-400" />
                  </div>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Upper:</span>
                      <span>${TECHNICAL_INDICATORS.bollinger.upper.toFixed(6)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Middle:</span>
                      <span>${TECHNICAL_INDICATORS.bollinger.middle.toFixed(6)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Lower:</span>
                      <span>${TECHNICAL_INDICATORS.bollinger.lower.toFixed(6)}</span>
                    </div>
                  </div>
                  <p className="text-sm mt-2 text-blue-400">Position: {TECHNICAL_INDICATORS.bollinger.position}</p>
                </div>

                <div className="p-4 rounded-xl bg-white/5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-gray-400">VWAP</span>
                    <Wallet className="w-5 h-5 text-green-400" />
                  </div>
                  <p className="text-3xl font-bold">${TECHNICAL_INDICATORS.vwap.value.toFixed(6)}</p>
                  <p className={`text-sm ${TECHNICAL_INDICATORS.vwap.position === "above" ? "text-green-400" : TECHNICAL_INDICATORS.vwap.position === "below" ? "text-red-400" : "text-gray-400"}`}>
                    Price is {TECHNICAL_INDICATORS.vwap.position} VWAP
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm mb-1">Overall Signal</p>
                    <p className={`text-2xl font-bold ${
                      TECHNICAL_INDICATORS.overallSignal.includes("buy") ? "text-green-400" :
                      TECHNICAL_INDICATORS.overallSignal.includes("sell") ? "text-red-400" :
                      "text-yellow-400"
                    }`}>
                      {TECHNICAL_INDICATORS.overallSignal.toUpperCase().replace("_", " ")}
                    </p>
                  </div>
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                    TECHNICAL_INDICATORS.overallSignal.includes("buy") ? "bg-green-500/20" :
                    TECHNICAL_INDICATORS.overallSignal.includes("sell") ? "bg-red-500/20" :
                    "bg-yellow-500/20"
                  }`}>
                    {TECHNICAL_INDICATORS.overallSignal.includes("buy") ? (
                      <TrendingUp className="w-8 h-8 text-green-400" />
                    ) : TECHNICAL_INDICATORS.overallSignal.includes("sell") ? (
                      <TrendingUp className="w-8 h-8 text-red-400 rotate-180" />
                    ) : (
                      <Activity className="w-8 h-8 text-yellow-400" />
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-400" />
              <span className="font-semibold">Solana Token Scanner</span>
            </div>
            <p className="text-sm text-gray-500">
              AI-powered gem detection for Solana tokens. Demo version.
            </p>
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <span>Neural Network v1.0</span>
              <span className="w-1 h-1 rounded-full bg-gray-600" />
              <span>Technical Indicators Active</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

"use client";

import { useState } from "react";
import {
  Search,
  Filter,
  Heart,
  MessageCircle,
  Share2,
  ExternalLink,
  Calendar,
  Globe,
  SlidersHorizontal,
} from "lucide-react";
import { ads, platforms, countries, formatNumber } from "@/lib/mockData";

export default function AdSpyPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState("All");
  const [selectedCountry, setSelectedCountry] = useState("All");
  const [showFilters, setShowFilters] = useState(false);

  const filteredAds = ads.filter((ad) => {
    const matchesSearch =
      !searchQuery ||
      ad.headline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ad.brand.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPlatform =
      selectedPlatform === "All" || ad.platform === selectedPlatform;
    const matchesCountry =
      selectedCountry === "All" || ad.country === selectedCountry;
    return matchesSearch && matchesPlatform && matchesCountry;
  });

  const platformColors: Record<string, string> = {
    Facebook: "bg-blue-500/10 text-blue-500",
    Instagram: "bg-pink-500/10 text-pink-500",
    TikTok: "bg-slate-800/10 text-slate-600 dark:text-slate-300",
    Google: "bg-emerald-500/10 text-emerald-500",
  };

  return (
    <div style={{ animation: "fadeInUp 0.5s ease forwards" }}>
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold font-display">
          AdSpy Search
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
          Search and analyze millions of ads across all major platforms.
        </p>
      </div>

      {/* Search Bar */}
      <div
        className="rounded-2xl border p-5 mb-6"
        style={{
          background: "var(--bg-card)",
          borderColor: "var(--border-color)",
        }}
      >
        <div className="flex gap-3 mb-4">
          <div className="flex-1 relative">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5"
              style={{ color: "var(--text-muted)" }}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search ads by keyword, brand, or product..."
              className="w-full pl-12 pr-4 py-3.5 rounded-xl text-sm transition-all focus:ring-2 focus:ring-brand-500/20"
              style={{
                background: "var(--bg-secondary)",
                border: "1px solid var(--border-color)",
                color: "var(--text-primary)",
              }}
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`px-4 py-3.5 rounded-xl flex items-center gap-2 text-sm font-medium transition-all cursor-pointer ${showFilters ? "bg-brand-500/10 text-brand-500" : ""}`}
            style={
              !showFilters
                ? {
                    background: "var(--bg-secondary)",
                    border: "1px solid var(--border-color)",
                    color: "var(--text-secondary)",
                  }
                : {}
            }
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span className="hidden sm:inline">Filters</span>
          </button>
          <button className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-500 to-accent-500 text-white text-sm font-semibold hover:shadow-lg hover:shadow-brand-500/25 transition-all cursor-pointer flex items-center gap-2">
            <Search className="w-4 h-4" /> Search
          </button>
        </div>

        {/* Filters */}
        {showFilters && (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-4 border-t"
            style={{
              borderColor: "var(--border-color)",
              animation: "fadeInUp 0.3s ease forwards",
            }}
          >
            <div>
              <label
                className="block text-xs font-medium mb-1.5"
                style={{ color: "var(--text-muted)" }}
              >
                Platform
              </label>
              <select
                value={selectedPlatform}
                onChange={(e) => setSelectedPlatform(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl text-sm cursor-pointer"
                style={{
                  background: "var(--bg-secondary)",
                  border: "1px solid var(--border-color)",
                  color: "var(--text-primary)",
                }}
              >
                {platforms.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                className="block text-xs font-medium mb-1.5"
                style={{ color: "var(--text-muted)" }}
              >
                Country
              </label>
              <select
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl text-sm cursor-pointer"
                style={{
                  background: "var(--bg-secondary)",
                  border: "1px solid var(--border-color)",
                  color: "var(--text-primary)",
                }}
              >
                {countries.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                className="block text-xs font-medium mb-1.5"
                style={{ color: "var(--text-muted)" }}
              >
                Engagement
              </label>
              <select
                className="w-full px-3 py-2.5 rounded-xl text-sm cursor-pointer"
                style={{
                  background: "var(--bg-secondary)",
                  border: "1px solid var(--border-color)",
                  color: "var(--text-primary)",
                }}
              >
                <option>Any</option>
                <option>High (&gt;10K likes)</option>
                <option>Medium (1K-10K)</option>
                <option>Low (&lt;1K)</option>
              </select>
            </div>
            <div>
              <label
                className="block text-xs font-medium mb-1.5"
                style={{ color: "var(--text-muted)" }}
              >
                Date Range
              </label>
              <select
                className="w-full px-3 py-2.5 rounded-xl text-sm cursor-pointer"
                style={{
                  background: "var(--bg-secondary)",
                  border: "1px solid var(--border-color)",
                  color: "var(--text-primary)",
                }}
              >
                <option>Last 7 days</option>
                <option>Last 14 days</option>
                <option>Last 30 days</option>
                <option>Last 90 days</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Results */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
          <span
            className="font-semibold"
            style={{ color: "var(--text-primary)" }}
          >
            {filteredAds.length}
          </span>{" "}
          ads found
        </p>
        <select
          className="px-3 py-2 rounded-lg text-sm cursor-pointer"
          style={{
            background: "var(--bg-secondary)",
            border: "1px solid var(--border-color)",
            color: "var(--text-primary)",
          }}
        >
          <option>Most Engagement</option>
          <option>Newest First</option>
          <option>Longest Running</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredAds.map((ad) => (
          <div
            key={ad.id}
            className="rounded-2xl border overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg group"
            style={{
              background: "var(--bg-card)",
              borderColor: "var(--border-color)",
            }}
          >
            {/* Ad preview */}
            <div
              className="h-48 flex items-center justify-center relative"
              style={{ background: "var(--bg-secondary)" }}
            >
              <span className="text-7xl">{ad.image}</span>
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold ${platformColors[ad.platform] || ""}`}
                >
                  {ad.platform}
                </span>
                <span
                  className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-500/10"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <Globe className="w-3 h-3 inline mr-1" />
                  {ad.country}
                </span>
              </div>
              <button
                className="absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all hover:scale-110 cursor-pointer"
                style={{ background: "var(--bg-glass)" }}
              >
                <ExternalLink
                  className="w-4 h-4"
                  style={{ color: "var(--text-secondary)" }}
                />
              </button>
            </div>

            {/* Ad info */}
            <div className="p-5">
              <p
                className="text-sm font-medium mb-1"
                style={{ color: "var(--text-muted)" }}
              >
                {ad.brand}
              </p>
              <h3 className="text-base font-semibold mb-4 line-clamp-2">
                {ad.headline}
              </h3>

              {/* Engagement metrics */}
              <div className="flex items-center gap-5 mb-4">
                <div
                  className="flex items-center gap-1.5 text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <Heart className="w-4 h-4 text-red-400" />
                  <span className="font-medium">{formatNumber(ad.likes)}</span>
                </div>
                <div
                  className="flex items-center gap-1.5 text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <MessageCircle className="w-4 h-4 text-brand-400" />
                  <span className="font-medium">
                    {formatNumber(ad.comments)}
                  </span>
                </div>
                <div
                  className="flex items-center gap-1.5 text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <Share2 className="w-4 h-4 text-emerald-400" />
                  <span className="font-medium">{formatNumber(ad.shares)}</span>
                </div>
              </div>

              <div
                className="flex items-center justify-between pt-4 border-t"
                style={{ borderColor: "var(--border-color)" }}
              >
                <div
                  className="flex items-center gap-1.5 text-xs"
                  style={{ color: "var(--text-muted)" }}
                >
                  <Calendar className="w-3.5 h-3.5" />
                  Running {ad.daysRunning} days
                </div>
                <span className="px-3 py-1.5 rounded-lg bg-brand-500/10 text-brand-500 text-xs font-semibold">
                  {ad.cta}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

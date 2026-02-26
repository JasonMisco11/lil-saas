"use client";

import { competitors, formatNumber } from "@/lib/mockData";
import {
  Search,
  TrendingUp,
  ArrowUpRight,
  DollarSign,
  Package,
  ShoppingBag,
  ExternalLink,
} from "lucide-react";
import { useState } from "react";

export default function CompetitorsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = competitors.filter(
    (c) =>
      !searchQuery || c.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div style={{ animation: "fadeInUp 0.5s ease forwards" }}>
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold font-display">
          Competitor Analysis
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
          Spy on competitor stores, their top products, and ad strategies.
        </p>
      </div>

      {/* Search */}
      <div
        className="rounded-2xl border p-5 mb-6 flex gap-3"
        style={{
          background: "var(--bg-card)",
          borderColor: "var(--border-color)",
        }}
      >
        <div className="flex-1 relative">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5"
            style={{ color: "var(--text-muted)" }}
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search stores by name or URL..."
            className="w-full pl-12 pr-4 py-3.5 rounded-xl text-sm transition-all focus:ring-2 focus:ring-brand-500/20"
            style={{
              background: "var(--bg-secondary)",
              border: "1px solid var(--border-color)",
              color: "var(--text-primary)",
            }}
          />
        </div>
        <button className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-500 to-accent-500 text-white text-sm font-semibold hover:shadow-lg hover:shadow-brand-500/25 transition-all cursor-pointer flex items-center gap-2">
          <Search className="w-4 h-4" /> Analyze
        </button>
      </div>

      {/* Results */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filtered.map((comp) => (
          <div
            key={comp.id}
            className="rounded-2xl border overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg group"
            style={{
              background: "var(--bg-card)",
              borderColor: "var(--border-color)",
            }}
          >
            {/* Store header */}
            <div
              className="p-6 border-b"
              style={{ borderColor: "var(--border-color)" }}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{comp.logo}</span>
                  <div>
                    <h3 className="text-lg font-semibold group-hover:text-brand-500 transition-colors">
                      {comp.name}
                    </h3>
                    <span className="inline-block px-2 py-0.5 rounded-full text-xs font-medium bg-accent-500/10 text-accent-500 mt-1">
                      {comp.platform}
                    </span>
                  </div>
                </div>
                <button
                  className="p-2 rounded-lg hover:bg-brand-500/5 transition-colors cursor-pointer"
                  style={{ color: "var(--text-muted)" }}
                >
                  <ExternalLink className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 p-6">
              <div
                className="rounded-xl p-3 border"
                style={{
                  background: "var(--bg-secondary)",
                  borderColor: "var(--border-color)",
                }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <DollarSign className="w-4 h-4 text-emerald-500" />
                  <span
                    className="text-xs"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Revenue
                  </span>
                </div>
                <p className="text-lg font-bold font-display">{comp.revenue}</p>
              </div>
              <div
                className="rounded-xl p-3 border"
                style={{
                  background: "var(--bg-secondary)",
                  borderColor: "var(--border-color)",
                }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <ShoppingBag className="w-4 h-4 text-brand-500" />
                  <span
                    className="text-xs"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Products
                  </span>
                </div>
                <p className="text-lg font-bold font-display">
                  {comp.products}
                </p>
              </div>
              <div
                className="rounded-xl p-3 border"
                style={{
                  background: "var(--bg-secondary)",
                  borderColor: "var(--border-color)",
                }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Package className="w-4 h-4 text-accent-500" />
                  <span
                    className="text-xs"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Ad Spend
                  </span>
                </div>
                <p className="text-lg font-bold font-display">{comp.adSpend}</p>
              </div>
              <div
                className="rounded-xl p-3 border"
                style={{
                  background: "var(--bg-secondary)",
                  borderColor: "var(--border-color)",
                }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <TrendingUp className="w-4 h-4 text-amber-500" />
                  <span
                    className="text-xs"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Growth
                  </span>
                </div>
                <p className="text-lg font-bold font-display text-emerald-500">
                  +{comp.growth}%
                </p>
              </div>
            </div>

            {/* Top product */}
            <div className="px-6 pb-6">
              <div
                className="rounded-xl p-4 border flex items-center justify-between"
                style={{
                  background: "var(--bg-secondary)",
                  borderColor: "var(--border-color)",
                }}
              >
                <div>
                  <p
                    className="text-xs mb-1"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Top Selling Product
                  </p>
                  <p className="text-sm font-semibold">{comp.topProduct}</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-brand-500" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

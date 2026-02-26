"use client";

import { useState } from "react";
import { Sparkline } from "@/components/ui/Sparkline";
import {
  products,
  categories,
  platforms,
  formatNumber,
  getScoreBg,
  getScoreClass,
} from "@/lib/mockData";
import Link from "next/link";
import { Filter, ShoppingBag, BarChart3, TrendingUp } from "lucide-react";

export default function TrendingPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedPlatform, setSelectedPlatform] = useState("All");
  const [sortBy, setSortBy] = useState("score");

  let filtered = products.filter((p) => {
    const catMatch =
      selectedCategory === "All" || p.category === selectedCategory;
    const platMatch =
      selectedPlatform === "All" || p.platform === selectedPlatform;
    return catMatch && platMatch;
  });

  if (sortBy === "score") filtered.sort((a, b) => b.score - a.score);
  else if (sortBy === "orders") filtered.sort((a, b) => b.orders - a.orders);
  else if (sortBy === "ads") filtered.sort((a, b) => b.adCount - a.adCount);

  const platformBadge: Record<string, string> = {
    Facebook: "bg-blue-500/10 text-blue-600",
    Instagram: "bg-pink-500/10 text-pink-600",
    TikTok: "bg-purple-500/10 text-purple-600",
  };

  return (
    <div style={{ animation: "fadeInUp 0.5s ease forwards" }}>
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold font-display">
          Trending Products
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
          Products with the highest growth potential right now.
        </p>
      </div>

      {/* Filters */}
      <div
        className="rounded-2xl border p-5 mb-6 flex flex-wrap items-center gap-3"
        style={{
          background: "var(--bg-card)",
          borderColor: "var(--border-color)",
        }}
      >
        <Filter className="w-4 h-4" style={{ color: "var(--text-muted)" }} />
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-3 py-2 rounded-xl text-sm cursor-pointer"
          style={{
            background: "var(--bg-secondary)",
            border: "1px solid var(--border-color)",
            color: "var(--text-primary)",
          }}
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select
          value={selectedPlatform}
          onChange={(e) => setSelectedPlatform(e.target.value)}
          className="px-3 py-2 rounded-xl text-sm cursor-pointer"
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
        <div className="ml-auto flex items-center gap-2">
          <span className="text-xs" style={{ color: "var(--text-muted)" }}>
            Sort by:
          </span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 rounded-xl text-sm cursor-pointer"
            style={{
              background: "var(--bg-secondary)",
              border: "1px solid var(--border-color)",
              color: "var(--text-primary)",
            }}
          >
            <option value="score">Trending Score</option>
            <option value="orders">Most Orders</option>
            <option value="ads">Most Ads</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filtered.map((product) => (
          <Link
            key={product.id}
            href={`/dashboard/product/${product.id}`}
            className="group rounded-2xl border overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            style={{
              background: "var(--bg-card)",
              borderColor: "var(--border-color)",
            }}
          >
            {/* Product image area */}
            <div
              className="h-40 flex items-center justify-center relative"
              style={{ background: "var(--bg-secondary)" }}
            >
              <span className="text-6xl group-hover:scale-110 transition-transform duration-300">
                {product.image}
              </span>
              {/* Score badge */}
              <div
                className={`absolute top-3 right-3 w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold border-2 ${getScoreBg(product.score)} ${getScoreClass(product.score)}`}
              >
                {product.score}
              </div>
              <span
                className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-semibold ${platformBadge[product.platform] || "bg-slate-500/10 text-slate-500"}`}
              >
                {product.platform}
              </span>
            </div>

            {/* Product info */}
            <div className="p-4">
              <h3 className="font-semibold text-sm mb-1 group-hover:text-brand-500 transition-colors">
                {product.name}
              </h3>
              <p
                className="text-xs mb-3"
                style={{ color: "var(--text-muted)" }}
              >
                {product.category}
              </p>

              {/* Sparkline */}
              <div className="mb-3">
                <Sparkline
                  data={product.trend}
                  color={product.score >= 80 ? "#10b981" : "#f59e0b"}
                  width={200}
                  height={32}
                />
              </div>

              {/* Metrics */}
              <div
                className="grid grid-cols-3 gap-2 pt-3 border-t"
                style={{ borderColor: "var(--border-color)" }}
              >
                <div className="text-center">
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                    Orders
                  </p>
                  <p className="text-sm font-semibold">
                    {formatNumber(product.orders)}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                    Revenue
                  </p>
                  <p className="text-sm font-semibold">{product.revenue}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                    Ads
                  </p>
                  <p className="text-sm font-semibold">{product.adCount}</p>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

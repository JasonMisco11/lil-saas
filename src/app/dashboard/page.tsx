"use client";

import {
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Package,
  Eye,
  DollarSign,
  BarChart3,
} from "lucide-react";
import { Sparkline } from "@/components/ui/Sparkline";
import { products, dashboardMetrics, formatNumber } from "@/lib/mockData";
import Link from "next/link";

export default function DashboardPage() {
  const metrics = [
    {
      label: "Products Tracked",
      value: formatNumber(dashboardMetrics.productsTracked),
      change: "+12.5%",
      up: true,
      icon: <Package className="w-5 h-5" />,
      trend: [10, 15, 12, 18, 22, 20, 28, 32, 30, 35],
      color: "#3b82f6",
    },
    {
      label: "Winning Products",
      value: formatNumber(dashboardMetrics.winningProducts),
      change: "+8.3%",
      up: true,
      icon: <TrendingUp className="w-5 h-5" />,
      trend: [5, 8, 6, 10, 12, 14, 13, 18, 22, 25],
      color: "#8b5cf6",
    },
    {
      label: "Ads Analyzed",
      value: formatNumber(dashboardMetrics.adsAnalyzed),
      change: "+24.1%",
      up: true,
      icon: <Eye className="w-5 h-5" />,
      trend: [20, 25, 22, 30, 35, 32, 38, 42, 45, 50],
      color: "#06b6d4",
    },
    {
      label: "Avg. ROI",
      value: dashboardMetrics.avgROI + "%",
      change: "+5.2%",
      up: true,
      icon: <DollarSign className="w-5 h-5" />,
      trend: [15, 18, 20, 22, 25, 28, 30, 35, 38, 42],
      color: "#10b981",
    },
  ];

  const topProducts = products.slice(0, 6);

  const recentActivity = [
    {
      action: "New winning product detected",
      product: "LED Galaxy Projector",
      time: "2 hours ago",
      type: "success",
    },
    {
      action: "Competitor launched new ad",
      product: "TrendyFinds Store",
      time: "4 hours ago",
      type: "warning",
    },
    {
      action: "Product score increased",
      product: "Mini Drone Camera",
      time: "6 hours ago",
      type: "info",
    },
    {
      action: "Saturation alert",
      product: "Cloud Slides Sandals",
      time: "8 hours ago",
      type: "danger",
    },
    {
      action: "New trending product",
      product: "Smart Water Bottle",
      time: "12 hours ago",
      type: "success",
    },
  ];

  return (
    <div style={{ animation: "fadeInUp 0.5s ease forwards" }}>
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold font-display">
          Dashboard
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
          Welcome back! Here's your product intelligence overview.
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {metrics.map((m, i) => (
          <div
            key={i}
            className="rounded-2xl p-5 border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg group relative overflow-hidden"
            style={{
              background: "var(--bg-card)",
              borderColor: "var(--border-color)",
            }}
          >
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-500 to-accent-500 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="flex items-center justify-between mb-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-brand-500"
                style={{ background: "rgba(59, 130, 246, 0.08)" }}
              >
                {m.icon}
              </div>
              <div
                className={`flex items-center gap-1 text-xs font-semibold ${m.up ? "text-emerald-500" : "text-red-500"}`}
              >
                {m.up ? (
                  <ArrowUpRight className="w-3.5 h-3.5" />
                ) : (
                  <ArrowDownRight className="w-3.5 h-3.5" />
                )}
                {m.change}
              </div>
            </div>
            <p className="text-2xl font-bold font-display mb-1">{m.value}</p>
            <div className="flex items-center justify-between">
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                {m.label}
              </p>
              <Sparkline
                data={m.trend}
                color={m.color}
                width={60}
                height={22}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Winning Products */}
        <div
          className="lg:col-span-2 rounded-2xl border p-6"
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--border-color)",
          }}
        >
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-semibold font-display">
              Top Winning Products
            </h2>
            <Link
              href="/dashboard/trending"
              className="text-sm text-brand-500 font-medium hover:text-brand-600 flex items-center gap-1"
            >
              View All <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th
                    className="text-left text-xs font-semibold uppercase tracking-wider pb-3"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Product
                  </th>
                  <th
                    className="text-left text-xs font-semibold uppercase tracking-wider pb-3"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Score
                  </th>
                  <th
                    className="text-left text-xs font-semibold uppercase tracking-wider pb-3 hidden md:table-cell"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Orders
                  </th>
                  <th
                    className="text-left text-xs font-semibold uppercase tracking-wider pb-3 hidden md:table-cell"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Trend
                  </th>
                  <th
                    className="text-left text-xs font-semibold uppercase tracking-wider pb-3"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Profit
                  </th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map((p) => (
                  <tr
                    key={p.id}
                    className="border-t transition-colors hover:bg-brand-500/3"
                    style={{ borderColor: "var(--border-color)" }}
                  >
                    <td className="py-3">
                      <Link
                        href={`/dashboard/product/${p.id}`}
                        className="flex items-center gap-3 hover:text-brand-500 transition-colors"
                      >
                        <span className="text-xl">{p.image}</span>
                        <div>
                          <p className="text-sm font-medium">{p.name}</p>
                          <p
                            className="text-xs"
                            style={{ color: "var(--text-muted)" }}
                          >
                            {p.category}
                          </p>
                        </div>
                      </Link>
                    </td>
                    <td className="py-3">
                      <span
                        className={`inline-flex items-center justify-center w-10 h-10 rounded-full text-sm font-bold border-2 ${p.score >= 80 ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/30" : p.score >= 60 ? "bg-amber-500/10 text-amber-500 border-amber-500/30" : "bg-red-500/10 text-red-500 border-red-500/30"}`}
                      >
                        {p.score}
                      </span>
                    </td>
                    <td
                      className="py-3 text-sm hidden md:table-cell"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {formatNumber(p.orders)}
                    </td>
                    <td className="py-3 hidden md:table-cell">
                      <Sparkline
                        data={p.trend}
                        color={p.score >= 80 ? "#10b981" : "#f59e0b"}
                      />
                    </td>
                    <td className="py-3 text-sm font-semibold text-emerald-500">
                      {p.profit}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Activity */}
        <div
          className="rounded-2xl border p-6"
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--border-color)",
          }}
        >
          <h2 className="text-lg font-semibold font-display mb-5">
            Recent Activity
          </h2>
          <div className="space-y-4">
            {recentActivity.map((a, i) => (
              <div key={i} className="flex items-start gap-3">
                <div
                  className={`w-2 h-2 rounded-full mt-2 shrink-0 ${a.type === "success" ? "bg-emerald-500" : a.type === "warning" ? "bg-amber-500" : a.type === "danger" ? "bg-red-500" : "bg-brand-500"}`}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{a.action}</p>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {a.product}
                  </p>
                </div>
                <span
                  className="text-xs shrink-0"
                  style={{ color: "var(--text-muted)" }}
                >
                  {a.time}
                </span>
              </div>
            ))}
          </div>

          {/* Quick Stats */}
          <div
            className="mt-6 pt-5 border-t space-y-3"
            style={{ borderColor: "var(--border-color)" }}
          >
            <h3 className="text-sm font-semibold">Today's Highlights</h3>
            {[
              {
                label: "New products found",
                value: "47",
                icon: <Package className="w-4 h-4 text-brand-500" />,
              },
              {
                label: "Ads analyzed",
                value: "2.3K",
                icon: <BarChart3 className="w-4 h-4 text-accent-500" />,
              },
              {
                label: "Alerts triggered",
                value: "8",
                icon: <TrendingUp className="w-4 h-4 text-emerald-500" />,
              },
            ].map((s, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {s.icon}
                  <span
                    className="text-sm"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {s.label}
                  </span>
                </div>
                <span className="text-sm font-semibold">{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

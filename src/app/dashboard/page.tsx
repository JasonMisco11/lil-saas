"use client";

import {
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Package,
  Eye,
  DollarSign,
  BarChart3,
  Activity,
  ShoppingBag,
} from "lucide-react";
import {
  AreaChart,
  BarChart,
  DoughnutChart,
  SparklineChart,
} from "@/components/ui/Charts";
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
      bgClass: "from-blue-500/10 to-blue-500/5",
    },
    {
      label: "Winning Products",
      value: formatNumber(dashboardMetrics.winningProducts),
      change: "+8.3%",
      up: true,
      icon: <TrendingUp className="w-5 h-5" />,
      trend: [5, 8, 6, 10, 12, 14, 13, 18, 22, 25],
      color: "#8b5cf6",
      bgClass: "from-violet-500/10 to-violet-500/5",
    },
    {
      label: "Ads Analyzed",
      value: formatNumber(dashboardMetrics.adsAnalyzed),
      change: "+24.1%",
      up: true,
      icon: <Eye className="w-5 h-5" />,
      trend: [20, 25, 22, 30, 35, 32, 38, 42, 45, 50],
      color: "#06b6d4",
      bgClass: "from-cyan-500/10 to-cyan-500/5",
    },
    {
      label: "Avg. ROI",
      value: dashboardMetrics.avgROI + "%",
      change: "+5.2%",
      up: true,
      icon: <DollarSign className="w-5 h-5" />,
      trend: [15, 18, 20, 22, 25, 28, 30, 35, 38, 42],
      color: "#10b981",
      bgClass: "from-emerald-500/10 to-emerald-500/5",
    },
  ];

  const topProducts = products.slice(0, 6);

  const recentActivity = [
    {
      action: "New winning product detected",
      product: "LED Galaxy Projector",
      time: "2h ago",
      type: "success",
    },
    {
      action: "Competitor launched new ad",
      product: "TrendyFinds Store",
      time: "4h ago",
      type: "warning",
    },
    {
      action: "Product score increased",
      product: "Mini Drone Camera",
      time: "6h ago",
      type: "info",
    },
    {
      action: "Saturation alert triggered",
      product: "Cloud Slides Sandals",
      time: "8h ago",
      type: "danger",
    },
    {
      action: "New trending product found",
      product: "Smart Water Bottle",
      time: "12h ago",
      type: "success",
    },
  ];

  return (
    <div className="animate-fadeInUp">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-extrabold font-display tracking-tight">
          Dashboard
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
          Welcome back! Here's your product intelligence overview.
        </p>
      </div>

      {/* KPI Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {metrics.map((m, i) => (
          <div
            key={i}
            className="group relative rounded-2xl p-5 border transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl overflow-hidden card-shine"
            style={{
              background: "var(--bg-card)",
              borderColor: "var(--border-color)",
              boxShadow: "var(--shadow-card)",
            }}
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-500 to-accent-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="flex items-center justify-between mb-4">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center"
                style={{
                  background: `linear-gradient(135deg, ${m.color}18, ${m.color}08)`,
                  color: m.color,
                }}
              >
                {m.icon}
              </div>
              <div
                className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-lg ${m.up ? "bg-emerald-500/10 text-emerald-500" : "bg-red-500/10 text-red-500"}`}
              >
                {m.up ? (
                  <ArrowUpRight className="w-3.5 h-3.5" />
                ) : (
                  <ArrowDownRight className="w-3.5 h-3.5" />
                )}
                {m.change}
              </div>
            </div>
            <p className="text-3xl font-extrabold font-display tracking-tight mb-1">
              {m.value}
            </p>
            <div className="flex items-center justify-between">
              <p
                className="text-xs font-medium"
                style={{ color: "var(--text-muted)" }}
              >
                {m.label}
              </p>
              <SparklineChart
                data={m.trend}
                color={m.color}
                width={80}
                height={28}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Revenue Trend Chart */}
        <div
          className="lg:col-span-2 rounded-2xl border p-6"
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--border-color)",
            boxShadow: "var(--shadow-card)",
          }}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold font-display">Revenue Trend</h2>
              <p
                className="text-xs mt-0.5"
                style={{ color: "var(--text-muted)" }}
              >
                Monthly product performance overview
              </p>
            </div>
            <div className="flex gap-2">
              {["7D", "30D", "90D"].map((p, i) => (
                <button
                  key={p}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${i === 1 ? "bg-brand-500 text-white shadow-md" : ""}`}
                  style={
                    i !== 1
                      ? {
                          background: "var(--bg-tertiary)",
                          color: "var(--text-muted)",
                        }
                      : {}
                  }
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
          <AreaChart
            labels={[
              "Jan",
              "Feb",
              "Mar",
              "Apr",
              "May",
              "Jun",
              "Jul",
              "Aug",
              "Sep",
              "Oct",
              "Nov",
              "Dec",
            ]}
            datasets={[
              {
                label: "Revenue",
                data: [
                  42000, 48000, 55000, 61000, 58000, 72000, 85000, 92000, 88000,
                  105000, 118000, 135000,
                ],
                borderColor: "#3b82f6",
                bgFrom: "rgba(59, 130, 246, 0.2)",
                bgTo: "rgba(59, 130, 246, 0.01)",
              },
              {
                label: "Ad Spend",
                data: [
                  12000, 15000, 18000, 20000, 19000, 24000, 28000, 30000, 27000,
                  32000, 35000, 38000,
                ],
                borderColor: "#8b5cf6",
                bgFrom: "rgba(139, 92, 246, 0.15)",
                bgTo: "rgba(139, 92, 246, 0.01)",
              },
            ]}
            height={280}
            showLegend={true}
          />
        </div>

        {/* Platform Distribution */}
        <div
          className="rounded-2xl border p-6"
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--border-color)",
            boxShadow: "var(--shadow-card)",
          }}
        >
          <h2 className="text-lg font-bold font-display mb-2">
            Platform Split
          </h2>
          <p className="text-xs mb-4" style={{ color: "var(--text-muted)" }}>
            Ad distribution by platform
          </p>
          <DoughnutChart
            labels={["Facebook", "TikTok", "Instagram", "Google"]}
            data={[42, 28, 20, 10]}
            colors={["#3b82f6", "#8b5cf6", "#ec4899", "#10b981"]}
            height={260}
            centerText="892K"
            centerSubtext="Total Ads"
          />
        </div>
      </div>

      {/* Ad Performance Bar Chart + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div
          className="lg:col-span-2 rounded-2xl border p-6"
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--border-color)",
            boxShadow: "var(--shadow-card)",
          }}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold font-display">
                Winning Products by Category
              </h2>
              <p
                className="text-xs mt-0.5"
                style={{ color: "var(--text-muted)" }}
              >
                Products with score 80+ per category
              </p>
            </div>
          </div>
          <BarChart
            labels={[
              "Home",
              "Tech",
              "Health",
              "Fashion",
              "Fitness",
              "Kitchen",
              "Pets",
              "Beauty",
            ]}
            datasets={[
              {
                label: "Products",
                data: [45, 38, 32, 28, 24, 22, 18, 15],
                backgroundColor: [
                  "#3b82f6",
                  "#8b5cf6",
                  "#06b6d4",
                  "#ec4899",
                  "#10b981",
                  "#f59e0b",
                  "#ef4444",
                  "#f97316",
                ],
                borderRadius: 10,
              },
            ]}
            height={260}
          />
        </div>

        {/* Recent Activity */}
        <div
          className="rounded-2xl border p-6"
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--border-color)",
            boxShadow: "var(--shadow-card)",
          }}
        >
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold font-display">Activity</h2>
            <Activity
              className="w-4 h-4"
              style={{ color: "var(--text-muted)" }}
            />
          </div>
          <div className="space-y-4">
            {recentActivity.map((a, i) => (
              <div key={i} className="flex items-start gap-3 group">
                <div
                  className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ring-4 ${a.type === "success" ? "bg-emerald-500 ring-emerald-500/20" : a.type === "warning" ? "bg-amber-500 ring-amber-500/20" : a.type === "danger" ? "bg-red-500 ring-red-500/20" : "bg-brand-500 ring-brand-500/20"}`}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{a.action}</p>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {a.product}
                  </p>
                </div>
                <span
                  className="text-xs shrink-0 font-medium"
                  style={{ color: "var(--text-muted)" }}
                >
                  {a.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Products Table */}
      <div
        className="rounded-2xl border p-6"
        style={{
          background: "var(--bg-card)",
          borderColor: "var(--border-color)",
          boxShadow: "var(--shadow-card)",
        }}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold font-display">
              Top Winning Products
            </h2>
            <p
              className="text-xs mt-0.5"
              style={{ color: "var(--text-muted)" }}
            >
              Highest scoring products this week
            </p>
          </div>
          <Link
            href="/dashboard/trending"
            className="text-sm text-brand-500 font-semibold hover:text-brand-600 flex items-center gap-1 transition-colors"
          >
            View All <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr
                className="border-b"
                style={{ borderColor: "var(--border-color)" }}
              >
                {[
                  "Product",
                  "Score",
                  "Orders",
                  "Revenue",
                  "Trend",
                  "Profit",
                ].map((h) => (
                  <th
                    key={h}
                    className="text-left text-xs font-bold uppercase tracking-wider pb-4 pr-4"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {topProducts.map((p) => (
                <tr
                  key={p.id}
                  className="border-b transition-colors"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  <td className="py-4 pr-4">
                    <Link
                      href={`/dashboard/product/${p.id}`}
                      className="flex items-center gap-3 hover:text-brand-500 transition-colors group"
                    >
                      <span className="text-2xl group-hover:scale-110 transition-transform">
                        {p.image}
                      </span>
                      <div>
                        <p className="text-sm font-semibold">{p.name}</p>
                        <p
                          className="text-xs"
                          style={{ color: "var(--text-muted)" }}
                        >
                          {p.category}
                        </p>
                      </div>
                    </Link>
                  </td>
                  <td className="py-4 pr-4">
                    <span
                      className={`inline-flex items-center justify-center w-11 h-11 rounded-xl text-sm font-bold border-2 ${p.score >= 80 ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/30" : p.score >= 60 ? "bg-amber-500/10 text-amber-500 border-amber-500/30" : "bg-red-500/10 text-red-500 border-red-500/30"}`}
                    >
                      {p.score}
                    </span>
                  </td>
                  <td
                    className="py-4 pr-4 text-sm font-medium"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {formatNumber(p.orders)}
                  </td>
                  <td
                    className="py-4 pr-4 text-sm font-medium"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {p.revenue}
                  </td>
                  <td className="py-4 pr-4">
                    <SparklineChart
                      data={p.trend}
                      color={p.score >= 80 ? "#10b981" : "#f59e0b"}
                      width={80}
                      height={28}
                    />
                  </td>
                  <td className="py-4 text-sm font-bold text-emerald-500">
                    {p.profit}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

"use client";

import { use } from "react";
import {
  products,
  ads,
  formatNumber,
  getScoreBg,
  getScoreClass,
} from "@/lib/mockData";
import { Sparkline } from "@/components/ui/Sparkline";
import {
  ArrowLeft,
  TrendingUp,
  ShoppingBag,
  DollarSign,
  Eye,
  BarChart3,
  Package,
  Calculator,
  ExternalLink,
  Heart,
  MessageCircle,
  Share2,
} from "lucide-react";
import Link from "next/link";

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const product = products.find((p) => p.id === parseInt(id)) || products[0];
  const relatedAds = ads.filter((a) => a.image === product.image).slice(0, 3);
  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  const sellingPrice = parseFloat(product.price.replace("$", ""));
  const costPrice = parseFloat(product.aliexpressPrice.replace("$", ""));
  const shippingCost = 2.5;
  const adCost = 5.0;
  const profit = sellingPrice - costPrice - shippingCost - adCost;
  const margin = ((profit / sellingPrice) * 100).toFixed(1);

  return (
    <div style={{ animation: "fadeInUp 0.5s ease forwards" }}>
      {/* Back button */}
      <Link
        href="/dashboard/trending"
        className="inline-flex items-center gap-2 text-sm font-medium mb-6 transition-colors hover:text-brand-500"
        style={{ color: "var(--text-secondary)" }}
      >
        <ArrowLeft className="w-4 h-4" /> Back to Trending
      </Link>

      {/* Product Header */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Product Image + Score */}
        <div
          className="rounded-2xl border p-8 flex flex-col items-center justify-center"
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--border-color)",
          }}
        >
          <span className="text-8xl mb-6">{product.image}</span>
          <div
            className={`w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold border-2 ${getScoreBg(product.score)} ${getScoreClass(product.score)}`}
          >
            {product.score}
          </div>
          <p className="text-xs mt-2" style={{ color: "var(--text-muted)" }}>
            Winning Score
          </p>
        </div>

        {/* Product Info */}
        <div
          className="lg:col-span-2 rounded-2xl border p-6"
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--border-color)",
          }}
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <span className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold bg-brand-500/10 text-brand-500 mb-2">
                {product.category}
              </span>
              <h1 className="text-2xl lg:text-3xl font-bold font-display">
                {product.name}
              </h1>
            </div>
            <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-accent-500/10 text-accent-500">
              {product.platform}
            </span>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            {[
              {
                icon: <ShoppingBag className="w-4 h-4 text-brand-500" />,
                label: "Total Orders",
                value: formatNumber(product.orders),
              },
              {
                icon: <DollarSign className="w-4 h-4 text-emerald-500" />,
                label: "Est. Revenue",
                value: product.revenue,
              },
              {
                icon: <Eye className="w-4 h-4 text-accent-500" />,
                label: "Active Ads",
                value: product.adCount.toString(),
              },
              {
                icon: <TrendingUp className="w-4 h-4 text-amber-500" />,
                label: "Profit/Unit",
                value: product.profit,
              },
            ].map((m, i) => (
              <div
                key={i}
                className="rounded-xl p-4 border"
                style={{
                  background: "var(--bg-secondary)",
                  borderColor: "var(--border-color)",
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  {m.icon}
                  <span
                    className="text-xs"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {m.label}
                  </span>
                </div>
                <p className="text-lg font-bold font-display">{m.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Trend Chart + Profit Calculator */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Trend Chart */}
        <div
          className="rounded-2xl border p-6"
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--border-color)",
          }}
        >
          <h2 className="text-lg font-semibold font-display flex items-center gap-2 mb-6">
            <BarChart3 className="w-5 h-5 text-brand-500" /> Trend Analysis
          </h2>
          <div className="flex justify-center">
            <Sparkline
              data={product.trend}
              color="#3b82f6"
              width={400}
              height={120}
            />
          </div>
          <div className="flex items-center justify-between mt-4 px-2">
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>
              10 weeks ago
            </span>
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>
              This week
            </span>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-3">
            <div
              className="rounded-lg p-3 text-center"
              style={{ background: "var(--bg-secondary)" }}
            >
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                Growth
              </p>
              <p className="text-sm font-bold text-emerald-500">
                +
                {(
                  ((product.trend[9] - product.trend[0]) / product.trend[0]) *
                  100
                ).toFixed(0)}
                %
              </p>
            </div>
            <div
              className="rounded-lg p-3 text-center"
              style={{ background: "var(--bg-secondary)" }}
            >
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                Peak
              </p>
              <p className="text-sm font-bold">{Math.max(...product.trend)}</p>
            </div>
            <div
              className="rounded-lg p-3 text-center"
              style={{ background: "var(--bg-secondary)" }}
            >
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                Momentum
              </p>
              <p className="text-sm font-bold text-brand-500">High</p>
            </div>
          </div>
        </div>

        {/* Profit Calculator */}
        <div
          className="rounded-2xl border p-6"
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--border-color)",
          }}
        >
          <h2 className="text-lg font-semibold font-display flex items-center gap-2 mb-6">
            <Calculator className="w-5 h-5 text-emerald-500" /> Profit
            Calculator
          </h2>
          <div className="space-y-4">
            {[
              {
                label: "Selling Price",
                value: `$${sellingPrice.toFixed(2)}`,
                color: "",
              },
              {
                label: "Product Cost (AliExpress)",
                value: `-$${costPrice.toFixed(2)}`,
                color: "text-red-500",
              },
              {
                label: "Estimated Shipping",
                value: `-$${shippingCost.toFixed(2)}`,
                color: "text-red-500",
              },
              {
                label: "Estimated Ad Cost / Sale",
                value: `-$${adCost.toFixed(2)}`,
                color: "text-red-500",
              },
            ].map((row, i) => (
              <div
                key={i}
                className="flex items-center justify-between py-2 border-b"
                style={{ borderColor: "var(--border-color)" }}
              >
                <span
                  className="text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {row.label}
                </span>
                <span className={`text-sm font-semibold ${row.color}`}>
                  {row.value}
                </span>
              </div>
            ))}
            <div className="flex items-center justify-between pt-4 rounded-xl p-4 bg-emerald-500/10 border border-emerald-500/20">
              <span className="text-sm font-semibold text-emerald-500">
                Net Profit / Unit
              </span>
              <span className="text-xl font-bold text-emerald-500">
                ${profit.toFixed(2)}
              </span>
            </div>
            <div
              className="flex items-center justify-between rounded-xl p-4"
              style={{ background: "var(--bg-secondary)" }}
            >
              <span
                className="text-sm"
                style={{ color: "var(--text-secondary)" }}
              >
                Profit Margin
              </span>
              <span className="text-lg font-bold text-brand-500">
                {margin}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Ads */}
      {relatedAds.length > 0 && (
        <div
          className="rounded-2xl border p-6 mb-8"
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--border-color)",
          }}
        >
          <h2 className="text-lg font-semibold font-display mb-5">
            Active Ads for This Product
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedAds.map((ad) => (
              <div
                key={ad.id}
                className="rounded-xl border p-4"
                style={{
                  background: "var(--bg-secondary)",
                  borderColor: "var(--border-color)",
                }}
              >
                <p
                  className="text-xs font-medium mb-1"
                  style={{ color: "var(--text-muted)" }}
                >
                  {ad.brand} · {ad.platform}
                </p>
                <p className="text-sm font-semibold mb-3">{ad.headline}</p>
                <div
                  className="flex items-center gap-4 text-xs"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <span className="flex items-center gap-1">
                    <Heart className="w-3 h-3 text-red-400" />{" "}
                    {formatNumber(ad.likes)}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="w-3 h-3 text-brand-400" />{" "}
                    {formatNumber(ad.comments)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Share2 className="w-3 h-3 text-emerald-400" />{" "}
                    {formatNumber(ad.shares)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div
          className="rounded-2xl border p-6"
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--border-color)",
          }}
        >
          <h2 className="text-lg font-semibold font-display mb-5">
            Related Products
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {relatedProducts.map((rp) => (
              <Link
                key={rp.id}
                href={`/dashboard/product/${rp.id}`}
                className="rounded-xl border p-4 text-center hover:-translate-y-1 transition-all duration-300 group"
                style={{
                  background: "var(--bg-secondary)",
                  borderColor: "var(--border-color)",
                }}
              >
                <span className="text-4xl block mb-2 group-hover:scale-110 transition-transform">
                  {rp.image}
                </span>
                <p className="text-sm font-semibold truncate group-hover:text-brand-500 transition-colors">
                  {rp.name}
                </p>
                <p
                  className="text-xs mt-1"
                  style={{ color: "var(--text-muted)" }}
                >
                  Score:{" "}
                  <span className={`font-bold ${getScoreClass(rp.score)}`}>
                    {rp.score}
                  </span>
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import Link from "next/link";
import {
  Search,
  TrendingUp,
  Eye,
  BarChart3,
  Shield,
  Zap,
  ArrowRight,
  ChevronRight,
  Star,
  Globe,
  Target,
  CheckCircle2,
  Sun,
  Moon,
} from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { Sparkline } from "@/components/ui/Sparkline";
import { useState, useEffect } from "react";

function AnimatedCounter({
  target,
  suffix = "",
}: {
  target: number;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [target]);
  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function LandingPage() {
  const { theme, toggleTheme } = useTheme();

  const features = [
    {
      icon: <Search className="w-6 h-6" />,
      title: "Advanced AdSpy",
      desc: "Search millions of ads across Facebook, Instagram, TikTok & Google with powerful filters.",
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Trending Products",
      desc: "Discover products gaining momentum before they go viral with our real-time trend engine.",
    },
    {
      icon: <Eye className="w-6 h-6" />,
      title: "Competitor Analysis",
      desc: "Spy on any store's ads, products, and estimated revenue to stay ahead of the game.",
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Profit Calculator",
      desc: "Instantly calculate margins with supplier prices, shipping costs, and ad spend estimates.",
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Saturation Checker",
      desc: "Know when a product is oversaturated and when it's the perfect time to enter.",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "AI Insights",
      desc: "Get AI-powered suggestions on winning creatives, audiences, and scaling strategies.",
    },
  ];

  const plans = [
    {
      name: "Starter",
      price: "$29",
      features: [
        "500 Ad searches/day",
        "50 Product tracks",
        "Basic analytics",
        "Email support",
      ],
      popular: false,
    },
    {
      name: "Pro",
      price: "$79",
      features: [
        "Unlimited searches",
        "500 Product tracks",
        "Advanced analytics",
        "Competitor spy",
        "AI Insights",
        "Priority support",
      ],
      popular: true,
    },
    {
      name: "Enterprise",
      price: "$199",
      features: [
        "Everything in Pro",
        "Unlimited tracks",
        "API access",
        "White-label reports",
        "Team seats (5)",
        "Dedicated manager",
      ],
      popular: false,
    },
  ];

  return (
    <div
      className="min-h-screen"
      style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}
    >
      {/* Theme Toggle - Fixed */}
      <button
        onClick={toggleTheme}
        className="fixed bottom-6 right-6 z-50 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 cursor-pointer"
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border-color)",
        }}
        aria-label="Toggle theme"
      >
        {theme === "light" ? (
          <Moon className="w-5 h-5 text-brand-600" />
        ) : (
          <Sun className="w-5 h-5 text-amber-400" />
        )}
      </button>

      {/* Navigation */}
      <nav
        className="fixed top-0 left-0 right-0 z-40 backdrop-blur-xl transition-all duration-300"
        style={{
          background: "var(--topbar-bg)",
          borderBottom: "1px solid var(--border-color)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center text-white font-bold text-sm">
              S
            </div>
            <span className="text-xl font-bold font-display">
              Spy
              <span className="bg-gradient-to-r from-brand-500 to-accent-500 bg-clip-text text-transparent">
                Drop
              </span>
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#features"
              className="text-sm font-medium transition-colors hover:text-brand-500"
              style={{ color: "var(--text-secondary)" }}
            >
              Features
            </a>
            <a
              href="#pricing"
              className="text-sm font-medium transition-colors hover:text-brand-500"
              style={{ color: "var(--text-secondary)" }}
            >
              Pricing
            </a>
            <Link
              href="/login"
              className="text-sm font-medium transition-colors hover:text-brand-500"
              style={{ color: "var(--text-secondary)" }}
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-brand-500 to-accent-500 text-white text-sm font-semibold hover:shadow-lg hover:shadow-brand-500/25 transition-all duration-300 hover:-translate-y-0.5"
            >
              Start Free Trial
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        {/* Background decoration */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(59,130,246,0.3) 0%, rgba(139,92,246,0.2) 40%, transparent 70%)",
          }}
        />
        <div className="absolute top-40 right-10 w-64 h-64 rounded-full opacity-10 blur-2xl pointer-events-none bg-accent-500" />
        <div className="absolute top-60 left-10 w-48 h-48 rounded-full opacity-10 blur-2xl pointer-events-none bg-brand-500" />

        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-8 bg-brand-500/10 text-brand-500 border border-brand-500/20"
            style={{ animation: "fadeInUp 0.6s ease forwards" }}
          >
            <Zap className="w-4 h-4" />
            <span>Trusted by 12,000+ dropshippers worldwide</span>
          </div>

          <h1
            className="text-5xl md:text-7xl font-bold font-display leading-tight mb-6"
            style={{ animation: "fadeInUp 0.6s ease 0.1s both" }}
          >
            Find{" "}
            <span className="bg-gradient-to-r from-brand-500 to-accent-500 bg-clip-text text-transparent">
              Winning Products
            </span>
            <br />
            Before Anyone Else
          </h1>

          <p
            className="text-lg md:text-xl max-w-2xl mx-auto mb-10"
            style={{
              color: "var(--text-secondary)",
              animation: "fadeInUp 0.6s ease 0.2s both",
            }}
          >
            Spy on competitors' ads, track trending products, and discover your
            next bestseller with the most advanced ad intelligence platform
            built for dropshippers.
          </p>

          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
            style={{ animation: "fadeInUp 0.6s ease 0.3s both" }}
          >
            <Link
              href="/signup"
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-brand-500 to-accent-500 text-white font-semibold text-lg hover:shadow-xl hover:shadow-brand-500/30 transition-all duration-300 hover:-translate-y-1 flex items-center gap-2"
            >
              Start Free Trial <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/dashboard"
              className="px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 hover:-translate-y-1 flex items-center gap-2"
              style={{
                background: "var(--bg-tertiary)",
                border: "1px solid var(--border-color)",
                color: "var(--text-primary)",
              }}
            >
              View Demo <ChevronRight className="w-5 h-5" />
            </Link>
          </div>

          {/* Mock Dashboard Preview */}
          <div
            className="max-w-4xl mx-auto rounded-2xl p-6 border shadow-2xl"
            style={{
              background: "var(--bg-card)",
              borderColor: "var(--border-color)",
              animation: "fadeInUp 0.6s ease 0.4s both",
            }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span
                className="ml-3 text-xs"
                style={{ color: "var(--text-muted)" }}
              >
                app.spydrop.io/dashboard
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              {[
                {
                  label: "Products Tracked",
                  value: "24,580",
                  trend: [10, 15, 12, 18, 22, 20, 28, 32, 30, 35],
                  color: "#3b82f6",
                },
                {
                  label: "Winning Products",
                  value: "1,243",
                  trend: [5, 8, 6, 10, 12, 14, 13, 18, 22, 25],
                  color: "#8b5cf6",
                },
                {
                  label: "Ads Analyzed",
                  value: "892K",
                  trend: [20, 25, 22, 30, 35, 32, 38, 42, 45, 50],
                  color: "#06b6d4",
                },
                {
                  label: "Avg. ROI",
                  value: "340%",
                  trend: [15, 18, 20, 22, 25, 28, 30, 35, 38, 42],
                  color: "#10b981",
                },
              ].map((m, i) => (
                <div
                  key={i}
                  className="rounded-xl p-4 border transition-all"
                  style={{
                    background: "var(--bg-secondary)",
                    borderColor: "var(--border-color)",
                  }}
                >
                  <p
                    className="text-xs mb-1"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {m.label}
                  </p>
                  <div className="flex items-end justify-between">
                    <span className="text-xl font-bold font-display">
                      {m.value}
                    </span>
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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                {
                  emoji: "🌌",
                  name: "LED Galaxy Projector",
                  score: 94,
                  orders: "12.8K",
                },
                {
                  emoji: "🧘",
                  name: "Posture Corrector Pro",
                  score: 91,
                  orders: "9.6K",
                },
                {
                  emoji: "🚁",
                  name: "Mini Drone Camera",
                  score: 92,
                  orders: "6.7K",
                },
              ].map((p, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 rounded-lg p-3 border transition-all"
                  style={{
                    background: "var(--bg-tertiary)",
                    borderColor: "var(--border-color)",
                  }}
                >
                  <span className="text-2xl">{p.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate">{p.name}</p>
                    <p
                      className="text-xs"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {p.orders} orders
                    </p>
                  </div>
                  <span className="text-sm font-bold text-emerald-500">
                    {p.score}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section
        className="py-12 border-y"
        style={{
          background: "var(--bg-secondary)",
          borderColor: "var(--border-color)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { label: "Active Users", value: 12000, suffix: "+" },
            { label: "Ads Tracked", value: 50, suffix: "M+" },
            { label: "Countries", value: 180, suffix: "+" },
            { label: "Winning Products Found", value: 25000, suffix: "+" },
          ].map((s, i) => (
            <div key={i}>
              <p className="text-3xl md:text-4xl font-bold font-display bg-gradient-to-r from-brand-500 to-accent-500 bg-clip-text text-transparent">
                <AnimatedCounter target={s.value} suffix={s.suffix} />
              </p>
              <p
                className="text-sm mt-1"
                style={{ color: "var(--text-secondary)" }}
              >
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-accent-500/10 text-accent-500 mb-4">
              Features
            </span>
            <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">
              Everything You Need to{" "}
              <span className="bg-gradient-to-r from-brand-500 to-accent-500 bg-clip-text text-transparent">
                Win
              </span>
            </h2>
            <p
              className="text-lg max-w-2xl mx-auto"
              style={{ color: "var(--text-secondary)" }}
            >
              Powerful tools designed specifically for dropshippers and
              e-commerce entrepreneurs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div
                key={i}
                className="group rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-default"
                style={{
                  background: "var(--bg-card)",
                  borderColor: "var(--border-color)",
                }}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-500/20 to-accent-500/20 flex items-center justify-center text-brand-500 mb-4 group-hover:scale-110 transition-transform duration-300">
                  {f.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        className="py-20 border-y"
        style={{
          background: "var(--bg-secondary)",
          borderColor: "var(--border-color)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-brand-500/10 text-brand-500 mb-4">
              How It Works
            </span>
            <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">
              Three Steps to{" "}
              <span className="bg-gradient-to-r from-brand-500 to-accent-500 bg-clip-text text-transparent">
                Success
              </span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                icon: <Search className="w-8 h-8" />,
                title: "Search & Discover",
                desc: "Use our powerful search engine to find winning ads and trending products across all major platforms.",
              },
              {
                step: "02",
                icon: <Target className="w-8 h-8" />,
                title: "Analyze & Validate",
                desc: "Deep-dive into product metrics, engagement data, and competitor strategies to validate your picks.",
              },
              {
                step: "03",
                icon: <TrendingUp className="w-8 h-8" />,
                title: "Launch & Scale",
                desc: "Import products, build your store, and scale with data-driven decisions backed by real ad intelligence.",
              },
            ].map((s, i) => (
              <div key={i} className="text-center group">
                <div className="relative inline-block mb-6">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center text-white mx-auto group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-brand-500/20">
                    {s.icon}
                  </div>
                  <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-accent-500 text-white text-xs font-bold flex items-center justify-center">
                    {s.step}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-3">{s.title}</h3>
                <p
                  className="text-sm leading-relaxed max-w-xs mx-auto"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-500/10 text-emerald-500 mb-4">
              Testimonials
            </span>
            <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">
              Loved by{" "}
              <span className="bg-gradient-to-r from-brand-500 to-accent-500 bg-clip-text text-transparent">
                Dropshippers
              </span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Alex Chen",
                role: "Shopify Store Owner",
                quote:
                  "SpyDrop helped me find 3 winning products in my first week. My store went from $0 to $15K/month in 30 days!",
                stars: 5,
              },
              {
                name: "Sarah M.",
                role: "E-commerce Entrepreneur",
                quote:
                  "The competitor analysis feature is insane. I can see exactly what my competitors are running and outperform them.",
                stars: 5,
              },
              {
                name: "David K.",
                role: "Dropshipping Coach",
                quote:
                  "I recommend SpyDrop to all my students. The product scoring system is incredibly accurate at predicting winners.",
                stars: 5,
              },
            ].map((t, i) => (
              <div
                key={i}
                className="rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                style={{
                  background: "var(--bg-card)",
                  borderColor: "var(--border-color)",
                }}
              >
                <div className="flex gap-1 mb-4">
                  {Array(t.stars)
                    .fill(0)
                    .map((_, j) => (
                      <Star
                        key={j}
                        className="w-4 h-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                </div>
                <p
                  className="text-sm leading-relaxed mb-6"
                  style={{ color: "var(--text-secondary)" }}
                >
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center text-white text-sm font-bold">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p
                      className="text-xs"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {t.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section
        id="pricing"
        className="py-20 border-y"
        style={{
          background: "var(--bg-secondary)",
          borderColor: "var(--border-color)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-brand-500/10 text-brand-500 mb-4">
              Pricing
            </span>
            <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">
              Simple, Transparent{" "}
              <span className="bg-gradient-to-r from-brand-500 to-accent-500 bg-clip-text text-transparent">
                Pricing
              </span>
            </h2>
            <p className="text-lg" style={{ color: "var(--text-secondary)" }}>
              Start free, upgrade when you're ready to scale.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, i) => (
              <div
                key={i}
                className={`rounded-2xl p-8 border transition-all duration-300 hover:-translate-y-2 relative ${plan.popular ? "ring-2 ring-brand-500 shadow-xl shadow-brand-500/10" : ""}`}
                style={{
                  background: "var(--bg-card)",
                  borderColor: plan.popular
                    ? "transparent"
                    : "var(--border-color)",
                }}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-brand-500 to-accent-500 text-white text-xs font-bold">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold font-display">
                    {plan.price}
                  </span>
                  <span
                    className="text-sm"
                    style={{ color: "var(--text-muted)" }}
                  >
                    /month
                  </span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f, j) => (
                    <li
                      key={j}
                      className="flex items-center gap-2 text-sm"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/signup"
                  className={`w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 hover:-translate-y-0.5 ${plan.popular ? "bg-gradient-to-r from-brand-500 to-accent-500 text-white hover:shadow-lg hover:shadow-brand-500/25" : ""}`}
                  style={
                    !plan.popular
                      ? {
                          background: "var(--bg-tertiary)",
                          border: "1px solid var(--border-color)",
                        }
                      : {}
                  }
                >
                  Get Started <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-6">
            Ready to Find Your Next{" "}
            <span className="bg-gradient-to-r from-brand-500 to-accent-500 bg-clip-text text-transparent">
              Winner
            </span>
            ?
          </h2>
          <p
            className="text-lg mb-10 max-w-xl mx-auto"
            style={{ color: "var(--text-secondary)" }}
          >
            Join 12,000+ dropshippers already using SpyDrop to find winning
            products and scale their businesses.
          </p>
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 px-10 py-4 rounded-xl bg-gradient-to-r from-brand-500 to-accent-500 text-white text-lg font-semibold hover:shadow-xl hover:shadow-brand-500/30 transition-all duration-300 hover:-translate-y-1"
          >
            Start Free Trial — No Credit Card <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="py-12 border-t"
        style={{
          background: "var(--bg-secondary)",
          borderColor: "var(--border-color)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center text-white font-bold text-xs">
                  S
                </div>
                <span className="text-lg font-bold font-display">SpyDrop</span>
              </div>
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                The #1 ad intelligence platform for dropshippers.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-3">Product</h4>
              <ul className="space-y-2">
                {[
                  "AdSpy Search",
                  "Trending Products",
                  "Competitor Analysis",
                  "Pricing",
                ].map((l, i) => (
                  <li key={i}>
                    <a
                      href="#"
                      className="text-sm transition-colors hover:text-brand-500"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-3">Company</h4>
              <ul className="space-y-2">
                {["About", "Blog", "Careers", "Contact"].map((l, i) => (
                  <li key={i}>
                    <a
                      href="#"
                      className="text-sm transition-colors hover:text-brand-500"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-3">Legal</h4>
              <ul className="space-y-2">
                {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
                  (l, i) => (
                    <li key={i}>
                      <a
                        href="#"
                        className="text-sm transition-colors hover:text-brand-500"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {l}
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </div>
          </div>
          <div
            className="border-t pt-6 flex flex-col md:flex-row items-center justify-between gap-4"
            style={{ borderColor: "var(--border-color)" }}
          >
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>
              © 2026 SpyDrop. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <Globe
                className="w-4 h-4"
                style={{ color: "var(--text-muted)" }}
              />
              <span className="text-sm" style={{ color: "var(--text-muted)" }}>
                Available worldwide
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

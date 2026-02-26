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
  Play,
  Sparkles,
} from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { useState, useEffect } from "react";

function AnimatedCounter({
  target,
  suffix = "",
  prefix = "",
}: {
  target: number;
  suffix?: string;
  prefix?: string;
}) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  useEffect(() => {
    setStarted(true);
    const duration = 2200;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else setCount(Math.floor(current));
    }, duration / steps);
    return () => clearInterval(timer);
  }, [target]);
  return (
    <span>
      {prefix}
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
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Trending Products",
      desc: "Discover products gaining momentum before they go viral with our real-time trend engine.",
      color: "from-emerald-500 to-teal-500",
    },
    {
      icon: <Eye className="w-6 h-6" />,
      title: "Competitor Analysis",
      desc: "Spy on any store's ads, products, and estimated revenue to stay ahead of the game.",
      color: "from-violet-500 to-purple-500",
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Profit Calculator",
      desc: "Instantly calculate margins with supplier prices, shipping costs, and ad spend estimates.",
      color: "from-orange-500 to-amber-500",
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Saturation Checker",
      desc: "Know when a product is oversaturated and when it's the perfect time to enter.",
      color: "from-rose-500 to-pink-500",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "AI Insights",
      desc: "Get AI-powered suggestions on winning creatives, audiences, and scaling strategies.",
      color: "from-indigo-500 to-blue-500",
    },
  ];

  const plans = [
    {
      name: "Starter",
      price: 29,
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
      price: 79,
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
      price: 199,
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
      className="min-h-screen overflow-hidden"
      style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}
    >
      {/* Theme Toggle */}
      <button
        onClick={toggleTheme}
        className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl cursor-pointer"
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border-color)",
          boxShadow: "var(--shadow-elevated)",
        }}
      >
        {theme === "light" ? (
          <Moon className="w-5 h-5 text-brand-600" />
        ) : (
          <Sun className="w-5 h-5 text-amber-400" />
        )}
      </button>

      {/* Navigation */}
      <nav
        className="fixed top-0 left-0 right-0 z-40 backdrop-blur-xl"
        style={{
          background: "var(--topbar-bg)",
          borderBottom: "1px solid var(--border-color)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-accent-600 flex items-center justify-center text-white font-bold shadow-lg shadow-brand-500/25">
              S
            </div>
            <span className="text-xl font-bold font-display tracking-tight">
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
              href="#how-it-works"
              className="text-sm font-medium transition-colors hover:text-brand-500"
              style={{ color: "var(--text-secondary)" }}
            >
              How It Works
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
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-500 to-accent-600 text-white text-sm font-semibold shadow-lg shadow-brand-500/25 hover:shadow-xl hover:shadow-brand-500/30 transition-all duration-300 hover:-translate-y-0.5"
            >
              Start Free Trial
            </Link>
          </div>
        </div>
      </nav>

      {/* ===== HERO SECTION ===== */}
      <section className="relative pt-28 pb-24 lg:pt-36 lg:pb-32">
        {/* Background blobs */}
        <div
          className="absolute top-20 -left-32 w-[500px] h-[500px] rounded-full opacity-30 blur-3xl pointer-events-none animate-blob"
          style={{ background: "linear-gradient(135deg, #3b82f6, #8b5cf6)" }}
        />
        <div
          className="absolute -top-20 right-0 w-[400px] h-[400px] rounded-full opacity-20 blur-3xl pointer-events-none animate-blob"
          style={{
            background: "linear-gradient(135deg, #ec4899, #8b5cf6)",
            animationDelay: "2s",
          }}
        />
        <div
          className="absolute bottom-0 left-1/2 w-[600px] h-[300px] rounded-full opacity-15 blur-3xl pointer-events-none animate-blob"
          style={{
            background: "linear-gradient(135deg, #06b6d4, #3b82f6)",
            animationDelay: "4s",
          }}
        />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-8 border animate-fadeInUp"
              style={{
                background:
                  "linear-gradient(135deg, rgba(59,130,246,0.08), rgba(139,92,246,0.08))",
                borderColor: "rgba(59,130,246,0.2)",
                color: "var(--text-primary)",
              }}
            >
              <Sparkles className="w-4 h-4 text-brand-500" />
              <span>
                Trusted by <strong className="text-brand-500">12,000+</strong>{" "}
                dropshippers worldwide
              </span>
            </div>

            {/* Headline */}
            <h1
              className="text-5xl sm:text-6xl lg:text-7xl font-extrabold font-display leading-[1.1] mb-6 tracking-tight animate-fadeInUp"
              style={{ animationDelay: "100ms", opacity: 0 }}
            >
              Find{" "}
              <span className="relative inline-block">
                <span
                  className="bg-gradient-to-r from-brand-500 via-accent-500 to-pink-500 bg-clip-text text-transparent"
                  style={{
                    backgroundSize: "200% auto",
                    animation: "gradientFlow 4s ease infinite",
                  }}
                >
                  Winning Products
                </span>
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 300 12"
                  fill="none"
                >
                  <path
                    d="M2 10C50 4 100 2 150 4C200 6 250 2 298 8"
                    stroke="url(#underlineGrad)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient
                      id="underlineGrad"
                      x1="0"
                      y1="0"
                      x2="300"
                      y2="0"
                    >
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
              <br />
              Before Anyone Else
            </h1>

            {/* Subheadline */}
            <p
              className="text-lg lg:text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-fadeInUp"
              style={{
                color: "var(--text-secondary)",
                animationDelay: "200ms",
                opacity: 0,
              }}
            >
              Spy on competitors' ads, track trending products, and discover
              your next bestseller with the most advanced ad intelligence
              platform.
            </p>

            {/* CTAs */}
            <div
              className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fadeInUp"
              style={{ animationDelay: "300ms", opacity: 0 }}
            >
              <Link
                href="/signup"
                className="group px-8 py-4 rounded-2xl bg-gradient-to-r from-brand-500 to-accent-600 text-white font-semibold text-lg shadow-xl shadow-brand-500/25 hover:shadow-2xl hover:shadow-brand-500/30 transition-all duration-300 hover:-translate-y-1 flex items-center gap-3"
              >
                Start Free Trial{" "}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/dashboard"
                className="group px-8 py-4 rounded-2xl font-semibold text-lg border transition-all duration-300 hover:-translate-y-1 flex items-center gap-3 hover:shadow-lg"
                style={{
                  background: "var(--bg-card)",
                  borderColor: "var(--border-color)",
                  boxShadow: "var(--shadow-card)",
                }}
              >
                <Play className="w-5 h-5 text-brand-500" /> View Demo
              </Link>
            </div>
          </div>

          {/* Mock Dashboard Preview */}
          <div
            className="mt-16 max-w-5xl mx-auto animate-fadeInUp"
            style={{ animationDelay: "450ms", opacity: 0 }}
          >
            <div
              className="rounded-2xl border p-1 relative"
              style={{
                background: "var(--bg-card)",
                borderColor: "var(--border-color)",
                boxShadow: "var(--shadow-elevated)",
              }}
            >
              <div
                className="rounded-xl overflow-hidden p-5"
                style={{ background: "var(--bg-primary)" }}
              >
                {/* Browser bar */}
                <div className="flex items-center gap-2 mb-5">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <div className="w-3 h-3 rounded-full bg-emerald-400" />
                  </div>
                  <div
                    className="flex-1 mx-4 px-4 py-1.5 rounded-lg text-xs"
                    style={{
                      background: "var(--bg-tertiary)",
                      color: "var(--text-muted)",
                    }}
                  >
                    app.spydrop.io/dashboard
                  </div>
                </div>
                {/* KPI Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
                  {[
                    {
                      label: "Products Tracked",
                      value: "24,580",
                      change: "+12.5%",
                      color: "#3b82f6",
                    },
                    {
                      label: "Winning Products",
                      value: "1,243",
                      change: "+8.3%",
                      color: "#8b5cf6",
                    },
                    {
                      label: "Ads Analyzed",
                      value: "892K",
                      change: "+24.1%",
                      color: "#06b6d4",
                    },
                    {
                      label: "Avg. ROI",
                      value: "340%",
                      change: "+5.2%",
                      color: "#10b981",
                    },
                  ].map((m, i) => (
                    <div
                      key={i}
                      className="rounded-xl p-4 border"
                      style={{
                        background: "var(--bg-card)",
                        borderColor: "var(--border-color)",
                      }}
                    >
                      <p
                        className="text-xs mb-2 font-medium"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {m.label}
                      </p>
                      <div className="flex items-end justify-between">
                        <span className="text-xl font-bold font-display">
                          {m.value}
                        </span>
                        <span className="text-xs font-semibold text-emerald-500">
                          {m.change}
                        </span>
                      </div>
                      <div
                        className="mt-2 h-1 rounded-full overflow-hidden"
                        style={{ background: "var(--bg-tertiary)" }}
                      >
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${60 + i * 10}%`,
                            background: m.color,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                {/* Product rows */}
                <div className="space-y-2">
                  {[
                    {
                      emoji: "🌌",
                      name: "LED Galaxy Projector",
                      score: 94,
                      revenue: "$384K",
                      trend: "+47%",
                    },
                    {
                      emoji: "🚁",
                      name: "Mini Drone Camera",
                      score: 92,
                      revenue: "$469K",
                      trend: "+38%",
                    },
                    {
                      emoji: "🧘",
                      name: "Posture Corrector Pro",
                      score: 91,
                      revenue: "$288K",
                      trend: "+56%",
                    },
                  ].map((p, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-4 rounded-xl p-3 border transition-colors"
                      style={{
                        background: "var(--bg-card)",
                        borderColor: "var(--border-color)",
                      }}
                    >
                      <span className="text-2xl">{p.emoji}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate">
                          {p.name}
                        </p>
                      </div>
                      <span className="text-sm font-bold text-emerald-500 hidden sm:block">
                        {p.score}
                      </span>
                      <span
                        className="text-sm font-medium hidden md:block"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {p.revenue}
                      </span>
                      <span className="text-xs font-semibold px-2 py-1 rounded-lg bg-emerald-500/10 text-emerald-500">
                        {p.trend}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
      <section
        className="py-16 border-y relative overflow-hidden"
        style={{ borderColor: "var(--border-color)" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-brand-500/5 via-accent-500/5 to-pink-500/5" />
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center relative z-10">
          {[
            { label: "Active Users", value: 12000, suffix: "+" },
            { label: "Ads Tracked", value: 50, suffix: "M+" },
            { label: "Countries", value: 180, suffix: "+" },
            { label: "Products Found", value: 25000, suffix: "+" },
          ].map((s, i) => (
            <div key={i} className="group">
              <p className="text-4xl lg:text-5xl font-extrabold font-display bg-gradient-to-r from-brand-500 to-accent-500 bg-clip-text text-transparent mb-1">
                <AnimatedCounter target={s.value} suffix={s.suffix} />
              </p>
              <p
                className="text-sm font-medium"
                style={{ color: "var(--text-secondary)" }}
              >
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section id="features" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-accent-500/10 text-accent-500 mb-5">
              <Sparkles className="w-3.5 h-3.5" /> Features
            </span>
            <h2 className="text-4xl lg:text-5xl font-extrabold font-display mb-5 tracking-tight">
              Everything You Need to{" "}
              <span className="bg-gradient-to-r from-brand-500 to-accent-500 bg-clip-text text-transparent">
                Win
              </span>
            </h2>
            <p
              className="text-lg max-w-2xl mx-auto leading-relaxed"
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
                className="group relative rounded-2xl p-7 border transition-all duration-500 hover:-translate-y-2 hover:shadow-xl card-shine"
                style={{
                  background: "var(--bg-card)",
                  borderColor: "var(--border-color)",
                  boxShadow: "var(--shadow-card)",
                }}
              >
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center text-white mb-5 shadow-lg group-hover:scale-110 transition-transform duration-500`}
                  style={{ boxShadow: `0 8px 20px rgba(0,0,0,0.15)` }}
                >
                  {f.icon}
                </div>
                <h3 className="text-lg font-bold mb-2 font-display">
                  {f.title}
                </h3>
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

      {/* ===== HOW IT WORKS ===== */}
      <section
        id="how-it-works"
        className="py-24 relative"
        style={{ background: "var(--bg-secondary)" }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-brand-500/10 text-brand-500 mb-5">
              How It Works
            </span>
            <h2 className="text-4xl lg:text-5xl font-extrabold font-display mb-5 tracking-tight">
              Three Steps to{" "}
              <span className="bg-gradient-to-r from-brand-500 to-accent-500 bg-clip-text text-transparent">
                Success
              </span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-16 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-brand-500 via-accent-500 to-pink-500 opacity-30" />
            {[
              {
                step: "01",
                icon: <Search className="w-8 h-8" />,
                title: "Search & Discover",
                desc: "Use our powerful search engine to find winning ads and trending products across all major platforms.",
                color: "from-brand-500 to-cyan-500",
              },
              {
                step: "02",
                icon: <Target className="w-8 h-8" />,
                title: "Analyze & Validate",
                desc: "Deep-dive into product metrics, engagement data, and competitor strategies to validate your picks.",
                color: "from-accent-500 to-pink-500",
              },
              {
                step: "03",
                icon: <TrendingUp className="w-8 h-8" />,
                title: "Launch & Scale",
                desc: "Import products, build your store, and scale with data-driven decisions backed by real ad intelligence.",
                color: "from-emerald-500 to-teal-500",
              },
            ].map((s, i) => (
              <div key={i} className="text-center relative group">
                <div className="relative inline-block mb-6">
                  <div
                    className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white mx-auto shadow-xl group-hover:scale-105 transition-all duration-500`}
                  >
                    {s.icon}
                  </div>
                  <span
                    className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-br from-brand-600 to-accent-600 text-white text-xs font-bold flex items-center justify-center shadow-md ring-4"
                    style={{ ringColor: "var(--bg-secondary)" }}
                  >
                    {s.step}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3 font-display">
                  {s.title}
                </h3>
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

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-emerald-500/10 text-emerald-500 mb-5">
              Testimonials
            </span>
            <h2 className="text-4xl lg:text-5xl font-extrabold font-display tracking-tight">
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
                avatar: "AC",
              },
              {
                name: "Sarah M.",
                role: "E-commerce Entrepreneur",
                quote:
                  "The competitor analysis feature is insane. I can see exactly what my competitors are running and outperform them.",
                avatar: "SM",
              },
              {
                name: "David K.",
                role: "Dropshipping Coach",
                quote:
                  "I recommend SpyDrop to all my students. The product scoring system is incredibly accurate at predicting winners.",
                avatar: "DK",
              },
            ].map((t, i) => (
              <div
                key={i}
                className="group rounded-2xl p-7 border transition-all duration-500 hover:-translate-y-2 hover:shadow-xl relative overflow-hidden"
                style={{
                  background: "var(--bg-card)",
                  borderColor: "var(--border-color)",
                  boxShadow: "var(--shadow-card)",
                }}
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-500 to-accent-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex gap-1 mb-5">
                  {Array(5)
                    .fill(0)
                    .map((_, j) => (
                      <Star
                        key={j}
                        className="w-4 h-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                </div>
                <p
                  className="text-sm leading-relaxed mb-6 italic"
                  style={{ color: "var(--text-secondary)" }}
                >
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-brand-500 to-accent-600 flex items-center justify-center text-white text-sm font-bold shadow-lg">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-bold">{t.name}</p>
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

      {/* ===== PRICING ===== */}
      <section
        id="pricing"
        className="py-24"
        style={{ background: "var(--bg-secondary)" }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-brand-500/10 text-brand-500 mb-5">
              Pricing
            </span>
            <h2 className="text-4xl lg:text-5xl font-extrabold font-display mb-5 tracking-tight">
              Simple, Transparent{" "}
              <span className="bg-gradient-to-r from-brand-500 to-accent-500 bg-clip-text text-transparent">
                Pricing
              </span>
            </h2>
            <p className="text-lg" style={{ color: "var(--text-secondary)" }}>
              Start free. Upgrade when ready. Cancel anytime.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, i) => (
              <div
                key={i}
                className={`rounded-2xl p-8 border transition-all duration-500 hover:-translate-y-3 relative card-shine ${plan.popular ? "ring-2 ring-brand-500 shadow-2xl scale-105" : "hover:shadow-xl"}`}
                style={{
                  background: "var(--bg-card)",
                  borderColor: plan.popular
                    ? "transparent"
                    : "var(--border-color)",
                  boxShadow: plan.popular
                    ? "0 25px 50px rgba(59,130,246,0.15)"
                    : "var(--shadow-card)",
                }}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-5 py-1.5 rounded-full bg-gradient-to-r from-brand-500 to-accent-600 text-white text-xs font-bold shadow-lg flex items-center gap-1.5">
                    <Zap className="w-3 h-3" /> Most Popular
                  </div>
                )}
                <h3 className="text-xl font-bold font-display mb-1">
                  {plan.name}
                </h3>
                <div className="mb-6 mt-4">
                  <span className="text-5xl font-extrabold font-display">
                    ${plan.price}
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
                      className="flex items-center gap-3 text-sm"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />{" "}
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/signup"
                  className={`w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-300 hover:-translate-y-0.5 ${plan.popular ? "bg-gradient-to-r from-brand-500 to-accent-600 text-white shadow-lg shadow-brand-500/25 hover:shadow-xl hover:shadow-brand-500/30" : "border hover:border-brand-500 hover:text-brand-500"}`}
                  style={
                    !plan.popular ? { borderColor: "var(--border-color)" } : {}
                  }
                >
                  Get Started <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-600 to-accent-600 opacity-[0.04]" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl lg:text-5xl font-extrabold font-display mb-6 tracking-tight">
            Ready to Find Your Next{" "}
            <span className="bg-gradient-to-r from-brand-500 to-accent-500 bg-clip-text text-transparent">
              Winner
            </span>
            ?
          </h2>
          <p
            className="text-lg mb-10 max-w-xl mx-auto leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            Join thousands of dropshippers already using SpyDrop to find winning
            products and scale their businesses.
          </p>
          <Link
            href="/signup"
            className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-gradient-to-r from-brand-500 to-accent-600 text-white text-lg font-bold shadow-2xl shadow-brand-500/25 hover:shadow-brand-500/40 transition-all duration-300 hover:-translate-y-1.5"
          >
            Start Free Trial — No Credit Card <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer
        className="py-14 border-t"
        style={{
          background: "var(--bg-secondary)",
          borderColor: "var(--border-color)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-10">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-accent-600 flex items-center justify-center text-white font-bold text-xs shadow-md">
                  S
                </div>
                <span className="text-lg font-bold font-display">SpyDrop</span>
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--text-muted)" }}
              >
                The #1 ad intelligence platform for dropshippers.
              </p>
            </div>
            {[
              {
                title: "Product",
                links: [
                  "AdSpy Search",
                  "Trending Products",
                  "Competitor Analysis",
                  "Pricing",
                ],
              },
              {
                title: "Company",
                links: ["About", "Blog", "Careers", "Contact"],
              },
              {
                title: "Legal",
                links: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
              },
            ].map((group, i) => (
              <div key={i}>
                <h4 className="font-bold text-sm mb-4">{group.title}</h4>
                <ul className="space-y-2.5">
                  {group.links.map((l, j) => (
                    <li key={j}>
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
            ))}
          </div>
          <div
            className="border-t pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
            style={{ borderColor: "var(--border-color)" }}
          >
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>
              © 2026 SpyDrop. All rights reserved.
            </p>
            <div className="flex items-center gap-2">
              <Globe
                className="w-4 h-4"
                style={{ color: "var(--text-muted)" }}
              />
              <span className="text-sm" style={{ color: "var(--text-muted)" }}>
                Available in 180+ countries
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

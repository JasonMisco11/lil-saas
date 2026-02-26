"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Search,
  TrendingUp,
  Users,
  CreditCard,
  Menu,
  X,
  Sun,
  Moon,
  Bell,
  ChevronDown,
  LogOut,
  Settings,
} from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { useState } from "react";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/dashboard/adspy", icon: Search, label: "AdSpy Search" },
  { href: "/dashboard/trending", icon: TrendingUp, label: "Trending Products" },
  { href: "/dashboard/competitors", icon: Users, label: "Competitors" },
  { href: "/dashboard/pricing", icon: CreditCard, label: "Pricing" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  return (
    <div
      className="min-h-screen flex"
      style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}
    >
      {/* Sidebar overlay on mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 flex flex-col border-r transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
        style={{
          background: "var(--sidebar-bg)",
          borderColor: "var(--border-color)",
        }}
      >
        {/* Logo */}
        <div
          className="h-16 px-5 flex items-center justify-between border-b"
          style={{ borderColor: "var(--border-color)" }}
        >
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center text-white font-bold text-sm">
              S
            </div>
            <span className="text-lg font-bold font-display">
              Spy
              <span className="bg-gradient-to-r from-brand-500 to-accent-500 bg-clip-text text-transparent">
                Drop
              </span>
            </span>
          </Link>
          <button
            className="lg:hidden p-1 cursor-pointer"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="w-5 h-5" style={{ color: "var(--text-muted)" }} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${isActive ? "bg-brand-500/10 text-brand-500" : "hover:bg-brand-500/5"}`}
                style={!isActive ? { color: "var(--text-secondary)" } : {}}
              >
                <item.icon className="w-5 h-5 shrink-0" />
                {item.label}
                {isActive && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-500" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom section */}
        <div
          className="p-3 border-t"
          style={{ borderColor: "var(--border-color)" }}
        >
          <div
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl"
            style={{ background: "var(--bg-secondary)" }}
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center text-white text-xs font-bold">
              JD
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">John Doe</p>
              <p
                className="text-xs truncate"
                style={{ color: "var(--text-muted)" }}
              >
                Pro Plan
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header
          className="sticky top-0 z-30 h-16 flex items-center justify-between px-5 border-b backdrop-blur-xl"
          style={{
            background: "var(--topbar-bg)",
            borderColor: "var(--border-color)",
          }}
        >
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden p-2 rounded-lg cursor-pointer"
              style={{ background: "var(--bg-secondary)" }}
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden md:flex items-center relative">
              <Search
                className="absolute left-3 w-4 h-4"
                style={{ color: "var(--text-muted)" }}
              />
              <input
                type="text"
                placeholder="Search products, ads, stores..."
                className="w-80 pl-10 pr-4 py-2 rounded-xl text-sm transition-all focus:ring-2 focus:ring-brand-500/20"
                style={{
                  background: "var(--bg-secondary)",
                  border: "1px solid var(--border-color)",
                  color: "var(--text-primary)",
                }}
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl transition-all hover:bg-brand-500/5 cursor-pointer"
              style={{ color: "var(--text-secondary)" }}
            >
              {theme === "light" ? (
                <Moon className="w-5 h-5" />
              ) : (
                <Sun className="w-5 h-5 text-amber-400" />
              )}
            </button>

            <button
              className="relative p-2 rounded-xl transition-all hover:bg-brand-500/5 cursor-pointer"
              style={{ color: "var(--text-secondary)" }}
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
            </button>

            <div className="relative ml-2">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 cursor-pointer"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center text-white text-xs font-bold">
                  JD
                </div>
                <ChevronDown
                  className="w-4 h-4"
                  style={{ color: "var(--text-muted)" }}
                />
              </button>
              {userMenuOpen && (
                <div
                  className="absolute right-0 top-12 w-48 rounded-xl border shadow-xl py-1 z-50"
                  style={{
                    background: "var(--bg-card)",
                    borderColor: "var(--border-color)",
                  }}
                >
                  <Link
                    href="/dashboard"
                    className="flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-brand-500/5 transition-colors"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    <Settings className="w-4 h-4" /> Settings
                  </Link>
                  <Link
                    href="/"
                    className="flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-brand-500/5 transition-colors text-red-500"
                  >
                    <LogOut className="w-4 h-4" /> Sign Out
                  </Link>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-5 lg:p-8 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}

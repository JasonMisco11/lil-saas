"use client";

import { useState } from "react";
import { CheckCircle2, ArrowRight, Zap, X } from "lucide-react";
import Link from "next/link";

export default function PricingPage() {
  const [annual, setAnnual] = useState(false);

  const plans = [
    {
      name: "Starter",
      desc: "Perfect for beginners getting started with dropshipping.",
      monthly: 29,
      annual: 23,
      features: [
        "500 Ad searches/day",
        "50 Product tracks",
        "Basic analytics",
        "Email support",
        "Facebook & Instagram ads",
      ],
      notIncluded: [
        "Competitor analysis",
        "AI Insights",
        "API access",
        "Team seats",
      ],
      popular: false,
      cta: "Start Free Trial",
    },
    {
      name: "Pro",
      desc: "For serious dropshippers ready to scale their business.",
      monthly: 79,
      annual: 63,
      features: [
        "Unlimited Ad searches",
        "500 Product tracks",
        "Advanced analytics",
        "Competitor spy",
        "AI Insights",
        "All platforms",
        "Priority support",
        "Export reports",
      ],
      notIncluded: ["API access", "Team seats"],
      popular: true,
      cta: "Start Free Trial",
    },
    {
      name: "Enterprise",
      desc: "For teams and agencies managing multiple stores.",
      monthly: 199,
      annual: 159,
      features: [
        "Everything in Pro",
        "Unlimited product tracks",
        "API access",
        "White-label reports",
        "Team seats (5 included)",
        "Custom integrations",
        "Dedicated account manager",
        "Phone support",
      ],
      notIncluded: [],
      popular: false,
      cta: "Contact Sales",
    },
  ];

  return (
    <div style={{ animation: "fadeInUp 0.5s ease forwards" }}>
      <div className="text-center mb-10">
        <h1 className="text-2xl lg:text-3xl font-bold font-display mb-2">
          Choose Your Plan
        </h1>
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
          Start free, upgrade when you're ready to scale. All plans include a
          7-day trial.
        </p>

        {/* Toggle */}
        <div className="flex items-center justify-center gap-3 mt-6">
          <span
            className={`text-sm font-medium ${!annual ? "" : ""}`}
            style={{
              color: !annual ? "var(--text-primary)" : "var(--text-muted)",
            }}
          >
            Monthly
          </span>
          <button
            onClick={() => setAnnual(!annual)}
            className={`relative w-14 h-7 rounded-full transition-colors duration-300 cursor-pointer ${annual ? "bg-brand-500" : ""}`}
            style={!annual ? { background: "var(--bg-tertiary)" } : {}}
          >
            <div
              className={`absolute top-0.5 w-6 h-6 rounded-full bg-white shadow-md transition-transform duration-300 ${annual ? "translate-x-7.5" : "translate-x-0.5"}`}
            />
          </button>
          <span
            className={`text-sm font-medium`}
            style={{
              color: annual ? "var(--text-primary)" : "var(--text-muted)",
            }}
          >
            Annual{" "}
            <span className="text-xs text-emerald-500 font-semibold">
              Save 20%
            </span>
          </span>
        </div>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
        {plans.map((plan, i) => {
          const price = annual ? plan.annual : plan.monthly;
          return (
            <div
              key={i}
              className={`rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-2 relative ${plan.popular ? "ring-2 ring-brand-500 shadow-xl shadow-brand-500/10" : "hover:shadow-lg"}`}
              style={{
                background: "var(--bg-card)",
                borderColor: plan.popular
                  ? "transparent"
                  : "var(--border-color)",
              }}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-brand-500 to-accent-500 text-white text-xs font-bold flex items-center gap-1">
                  <Zap className="w-3 h-3" /> Most Popular
                </div>
              )}

              <h3 className="text-xl font-semibold mb-1">{plan.name}</h3>
              <p
                className="text-sm mb-5"
                style={{ color: "var(--text-secondary)" }}
              >
                {plan.desc}
              </p>

              <div className="mb-6">
                <span className="text-4xl font-bold font-display">
                  ${price}
                </span>
                <span
                  className="text-sm"
                  style={{ color: "var(--text-muted)" }}
                >
                  /month
                </span>
                {annual && (
                  <p className="text-xs mt-1 text-emerald-500">
                    ${price * 12}/year · save $
                    {(plan.monthly - plan.annual) * 12}/year
                  </p>
                )}
              </div>

              <Link
                href="/signup"
                className={`w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 hover:-translate-y-0.5 mb-6 ${plan.popular ? "bg-gradient-to-r from-brand-500 to-accent-500 text-white hover:shadow-lg hover:shadow-brand-500/25" : ""}`}
                style={
                  !plan.popular
                    ? {
                        background: "var(--bg-tertiary)",
                        border: "1px solid var(--border-color)",
                      }
                    : {}
                }
              >
                {plan.cta} <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="space-y-3">
                {plan.features.map((f, j) => (
                  <div
                    key={j}
                    className="flex items-center gap-2 text-sm"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    {f}
                  </div>
                ))}
                {plan.notIncluded.map((f, j) => (
                  <div
                    key={j}
                    className="flex items-center gap-2 text-sm"
                    style={{ color: "var(--text-muted)" }}
                  >
                    <X className="w-4 h-4 shrink-0 opacity-40" />
                    {f}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* FAQ Section */}
      <div className="max-w-3xl mx-auto">
        <h2 className="text-xl font-bold font-display text-center mb-6">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {[
            {
              q: "Can I cancel my subscription anytime?",
              a: "Yes, you can cancel anytime. No hidden fees or long-term contracts.",
            },
            {
              q: "Do I need a credit card for the free trial?",
              a: "No! Start your 7-day free trial with just an email address.",
            },
            {
              q: "Can I switch plans later?",
              a: "Absolutely. Upgrade or downgrade at any time. Changes take effect on your next billing cycle.",
            },
            {
              q: "Do you offer refunds?",
              a: "We offer a 30-day money-back guarantee. If you're not satisfied, we'll refund you — no questions asked.",
            },
          ].map((faq, i) => (
            <div
              key={i}
              className="rounded-xl border p-5"
              style={{
                background: "var(--bg-card)",
                borderColor: "var(--border-color)",
              }}
            >
              <h3 className="text-sm font-semibold mb-2">{faq.q}</h3>
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

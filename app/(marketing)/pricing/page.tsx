"use client";

import { useState } from "react";
import PricingCard from "@/components/marketing/PricingCard";

export default function PricingPage() {
  const [yearly, setYearly] = useState(false);

  const pricingPlans = [
    {
      name: "Starter",
      monthlyPrice: 29,
      yearlyPrice: 22,
      description: "Measure, analyze and optimize your inbound call campaigns ROI.",
      includedUsage: {
        users: "Unlimited Users",
        callFlows: 15,
        localNum: "Local num for $1.15 p/mo",
        perMinute: "$0.0225 p/min",
        integration: "Twilio integration",
      },
      features: [
        "Inbound Call Tracking",
        "Call Recording",
        "Voicemail",
        "Open / Close Hours",
        "Whisper & Greeting",
        "User Permissions",
        "Blacklist",
        "Two-way SMS texting",
        "Spam Blocking",
      ],
      ctaText: "Start 15 Day Free Trial",
      popular: false,
    },
    {
      name: "Pro",
      monthlyPrice: 79,
      yearlyPrice: 59,
      description: "Measure, analyze and optimize your inbound call campaigns ROI.",
      includedUsage: {
        users: "Unlimited Users",
        callFlows: 50,
        localNum: "Local num for $1.15 p/mo",
        perMinute: "$0.0225 p/min",
        integration: "Twilio integration",
      },
      features: [
        "Dynamic Number Insertion (DNI)",
        "Advanced Call Flow Drag & Drop Builder with IVR",
        "Keyword Tracking",
        "Scheduled Reports",
        "Advanced Reporting",
        "Zapier Integration",
        "Google Ads Integration",
        "Microsoft Ads Integration",
      ],
      ctaText: "Start 15 Day Free Trial",
      popular: true,
    },
    {
      name: "Agency",
      monthlyPrice: 199,
      yearlyPrice: 149,
      description: "Measure, analyze and optimize your call campaigns ROI.",
      includedUsage: {
        users: "Unlimited Users",
        callFlows: 150,
        localNum: "Local num for $1.15 p/mo",
        perMinute: "$0.0225 p/min",
        integration: "Twilio integration",
      },
      features: [
        "Full white-label",
        "Custom domain",
        "Local lead generation client billing",
        "Client portal",
        "Automated Client Invoicing",
        "Automatic suspension of calls upon non-payment",
        "Stripe integration",
      ],
      ctaText: "Start 15 Day Free Trial",
      popular: false,
    },
  ];

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Call Tracking Pricing
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Say &quot;NO&quot; to the high usage fees charged by the other call tracking providers.
          </p>

          {/* Toggle */}
          <div className="flex items-center justify-center space-x-4 mb-8">
            <span className={`text-sm font-medium ${!yearly ? "text-gray-900" : "text-gray-500"}`}>
              Monthly
            </span>
            <button
              onClick={() => setYearly(!yearly)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                yearly ? "bg-primary" : "bg-gray-300"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  yearly ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
            <span className={`text-sm font-medium ${yearly ? "text-gray-900" : "text-gray-500"}`}>
              Yearly (Save 25%)
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPlans.map((plan) => (
            <PricingCard key={plan.name} {...plan} yearly={yearly} />
          ))}
        </div>
      </div>
    </div>
  );
}


"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { ArrowRight, Check } from "lucide-react";
import { PlanType } from "@/lib/types/user";

interface PlanUpgradeProps {
  currentPlan: PlanType;
}

export default function PlanUpgrade({ currentPlan }: PlanUpgradeProps) {
  const plans = {
    starter: { name: "Starter", price: 29, next: "pro" as PlanType },
    pro: { name: "Pro", price: 79, next: "agency" as PlanType },
    agency: { name: "Agency", price: 199, next: null },
  };

  const currentPlanInfo = plans[currentPlan];

  if (!currentPlanInfo.next) {
    return (
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-6 text-white">
        <h3 className="text-xl font-bold mb-2">You&apos;re on our highest plan!</h3>
        <p className="text-blue-100">You have access to all features.</p>
      </div>
    );
  }

  const nextPlanInfo = plans[currentPlanInfo.next];

  return (
    <div className="bg-white rounded-lg shadow p-6 border-2 border-primary">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Upgrade to {nextPlanInfo.name}</h3>
          <p className="text-sm text-gray-600 mt-1">
            Unlock more features and higher limits for just ${nextPlanInfo.price}/month
          </p>
        </div>
        <Link
          href="/pricing"
          className="inline-flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
        >
          Upgrade Now
          <ArrowRight className="h-4 w-4 ml-2" />
        </Link>
      </div>
      <div className="border-t pt-4">
        <p className="text-sm font-medium text-gray-900 mb-2">What you&apos;ll get:</p>
        <ul className="space-y-1 text-sm text-gray-600">
          <li className="flex items-center">
            <Check className="h-4 w-4 text-green-600 mr-2" />
            More call flows
          </li>
          <li className="flex items-center">
            <Check className="h-4 w-4 text-green-600 mr-2" />
            Advanced reporting
          </li>
          <li className="flex items-center">
            <Check className="h-4 w-4 text-green-600 mr-2" />
            Priority support
          </li>
        </ul>
      </div>
    </div>
  );
}


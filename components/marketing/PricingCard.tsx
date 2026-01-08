import Link from "next/link";
import { Check } from "lucide-react";

interface PricingCardProps {
  name: string;
  monthlyPrice: number;
  yearlyPrice: number;
  yearly: boolean;
  description: string;
  includedUsage: {
    users: string;
    callFlows: number;
    localNum: string;
    perMinute: string;
    integration: string;
  };
  features: string[];
  ctaText: string;
  popular?: boolean;
}

export default function PricingCard({
  name,
  monthlyPrice,
  yearlyPrice,
  yearly,
  description,
  includedUsage,
  features,
  ctaText,
  popular = false,
}: PricingCardProps) {
  const price = yearly ? yearlyPrice : monthlyPrice;
  const originalPrice = yearly ? monthlyPrice * 12 : monthlyPrice;

  return (
    <div
      className={`bg-white rounded-lg shadow-lg border-2 ${
        popular ? "border-primary scale-105" : "border-gray-200"
      } p-8 flex flex-col h-full`}
    >
      {popular && (
        <div className="bg-primary text-white text-xs font-semibold px-3 py-1 rounded-full w-fit mx-auto mb-4">
          MOST POPULAR
        </div>
      )}
      
      <h3 className="text-2xl font-bold text-gray-900 mb-2">{name} Plan</h3>
      
      <div className="mb-4">
        <div className="flex items-baseline">
          <span className="text-4xl font-bold text-gray-900">${price}</span>
          {yearly && (
            <span className="text-xl text-gray-500 line-through ml-2">
              ${Math.round(originalPrice)}
            </span>
          )}
        </div>
        <p className="text-gray-600 mt-1">Per Month + usage</p>
        {yearly && (
          <p className="text-sm text-gray-500 mt-1">
            Billed ${yearlyPrice * 12} Per Year
          </p>
        )}
      </div>

      <p className="text-gray-600 mb-6">{description}</p>

      <div className="mb-6">
        <h4 className="font-semibold text-gray-900 mb-3">Included usage:</h4>
        <ul className="space-y-2 text-sm text-gray-600">
          <li>{includedUsage.users}</li>
          <li>{includedUsage.callFlows} Call Flows</li>
          <li>{includedUsage.localNum}</li>
          <li>{includedUsage.perMinute}</li>
          <li>{includedUsage.integration}</li>
        </ul>
      </div>

      <div className="mb-6 flex-grow">
        <h4 className="font-semibold text-gray-900 mb-3">
          {name === "Starter" ? "Features:" : "Starter features, plus:"}
        </h4>
        <ul className="space-y-2">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start text-sm text-gray-600">
              <Check className="h-5 w-5 text-primary mr-2 flex-shrink-0 mt-0.5" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <Link
        href="/register"
        className={`block text-center py-3 px-6 rounded-md font-semibold transition-colors ${
          popular
            ? "bg-primary text-white hover:bg-primary/90"
            : "bg-gray-100 text-gray-900 hover:bg-gray-200"
        }`}
      >
        {ctaText}
      </Link>
    </div>
  );
}


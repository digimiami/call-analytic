import { Phone, PhoneCall, PhoneOff, TrendingUp } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  icon: React.ReactNode;
  trend?: "up" | "down" | "neutral";
}

function StatCard({ title, value, change, icon, trend = "neutral" }: StatCardProps) {
  const trendColor =
    trend === "up" ? "text-green-600" : trend === "down" ? "text-red-600" : "text-gray-600";

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-2">{value}</p>
          {change && (
            <p className={`text-sm mt-1 ${trendColor}`}>
              {change} from last month
            </p>
          )}
        </div>
        <div className="p-3 bg-primary/10 rounded-lg">{icon}</div>
      </div>
    </div>
  );
}

export default function StatsCards() {
  // TODO: Replace with actual data from API
  const stats = [
    {
      title: "Total Calls",
      value: "1,234",
      change: "+12.5%",
      icon: <Phone className="h-6 w-6 text-primary" />,
      trend: "up" as const,
    },
    {
      title: "Answered",
      value: "987",
      change: "+8.2%",
      icon: <PhoneCall className="h-6 w-6 text-green-600" />,
      trend: "up" as const,
    },
    {
      title: "Missed",
      value: "247",
      change: "-5.1%",
      icon: <PhoneOff className="h-6 w-6 text-red-600" />,
      trend: "down" as const,
    },
    {
      title: "Conversion Rate",
      value: "45.2%",
      change: "+3.4%",
      icon: <TrendingUp className="h-6 w-6 text-primary" />,
      trend: "up" as const,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <StatCard key={index} {...stat} />
      ))}
    </div>
  );
}


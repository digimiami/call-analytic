import StatsCards from "@/components/dashboard/StatsCards";
import CallChart from "@/components/dashboard/CallChart";

export default function DashboardPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-600">
          Overview of your call tracking analytics and performance metrics.
        </p>
      </div>

      <StatsCards />

      <div className="mb-8">
        <CallChart />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Calls</h3>
          <div className="space-y-4">
            <p className="text-sm text-gray-600">No recent calls to display.</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Sources</h3>
          <div className="space-y-4">
            <p className="text-sm text-gray-600">No source data available.</p>
          </div>
        </div>
      </div>
    </div>
  );
}


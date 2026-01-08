import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import PlanUpgrade from "@/components/dashboard/PlanUpgrade";
import UserSettings from "@/components/dashboard/UserSettings";
import IntegrationSettings from "@/components/dashboard/IntegrationSettings";

export default async function SettingsPage() {
  const session = await getServerSession(authOptions);
  const plan = (session?.user as any)?.plan || "starter";

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="mt-1 text-sm text-gray-600">
          Manage your account settings, plan, and integrations.
        </p>
      </div>

      <div className="space-y-6">
        <PlanUpgrade currentPlan={plan} />
        <UserSettings />
        <IntegrationSettings />
      </div>
    </div>
  );
}


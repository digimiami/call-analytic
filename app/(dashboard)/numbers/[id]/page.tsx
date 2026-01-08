"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import NumberForm from "@/components/dashboard/NumberForm";
import { PhoneNumber } from "@/lib/types/number";

export default function NumberDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [number, setNumber] = useState<PhoneNumber | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Replace with actual API call
    if (params.id !== "new") {
      // Fetch number details
      setLoading(false);
      // For now, set to null to show form
      setNumber(null);
    } else {
      setLoading(false);
    }
  }, [params.id]);

  const handleSave = async (data: Partial<PhoneNumber>) => {
    // TODO: Replace with actual API call
    try {
      const response = await fetch(`/api/numbers${params.id !== "new" ? `/${params.id}` : ""}`, {
        method: params.id === "new" ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        router.push("/dashboard/numbers");
      }
    } catch (error) {
      console.error("Error saving number:", error);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          {params.id === "new" ? "Add Phone Number" : "Edit Phone Number"}
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          {params.id === "new"
            ? "Add a new phone number to track calls."
            : "Update phone number configuration."}
        </p>
      </div>

      <div className="bg-white rounded-lg shadow p-6 max-w-2xl">
        <NumberForm
          number={number || undefined}
          onSave={handleSave}
          onCancel={() => router.push("/dashboard/numbers")}
        />
      </div>
    </div>
  );
}


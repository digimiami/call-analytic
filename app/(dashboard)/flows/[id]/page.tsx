"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import FlowBuilder from "@/components/dashboard/FlowBuilder";
import { CallFlow } from "@/lib/types/flow";

export default function FlowDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [flow, setFlow] = useState<CallFlow | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Replace with actual API call
    if (params.id !== "new") {
      // Fetch flow details
      setLoading(false);
      // For now, create a default flow
      setFlow({
        id: params.id as string,
        name: "",
        type: "forward",
        configuration: {},
        isActive: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    } else {
      setFlow({
        id: "new",
        name: "",
        type: "forward",
        configuration: {},
        isActive: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      setLoading(false);
    }
  }, [params.id]);

  const handleSave = async (updatedFlow: CallFlow) => {
    try {
      const response = await fetch(`/api/flows${params.id !== "new" ? `/${params.id}` : ""}`, {
        method: params.id === "new" ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedFlow),
      });

      if (response.ok) {
        router.push("/dashboard/flows");
      }
    } catch (error) {
      console.error("Error saving flow:", error);
    }
  };

  if (loading || !flow) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          {params.id === "new" ? "Create Call Flow" : "Edit Call Flow"}
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          {params.id === "new"
            ? "Create a new call routing flow."
            : "Edit your call flow configuration."}
        </p>
      </div>

      <FlowBuilder flow={flow} onSave={handleSave} />
    </div>
  );
}


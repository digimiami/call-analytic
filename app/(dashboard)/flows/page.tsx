"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Edit, Trash2, Play, Pause } from "lucide-react";
import { CallFlow } from "@/lib/types/flow";

export default function FlowsPage() {
  const [flows, setFlows] = useState<CallFlow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Replace with actual API call
    setLoading(false);
    setFlows([]);
  }, []);

  const handleToggleActive = async (flowId: string) => {
    // TODO: Replace with actual API call
    setFlows(
      flows.map((flow) =>
        flow.id === flowId ? { ...flow, isActive: !flow.isActive } : flow
      )
    );
  };

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Call Flows</h1>
          <p className="mt-1 text-sm text-gray-600">
            Create and manage call routing flows for your phone numbers.
          </p>
        </div>
        <Link
          href="/dashboard/flows/new"
          className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90"
        >
          <Plus className="h-4 w-4 mr-2" />
          Create Flow
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <p className="text-gray-600">Loading flows...</p>
        </div>
      ) : flows.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <p className="text-gray-600 mb-4">No call flows found.</p>
          <Link
            href="/dashboard/flows/new"
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90"
          >
            <Plus className="h-4 w-4 mr-2" />
            Create Your First Flow
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {flows.map((flow) => (
            <div key={flow.id} className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{flow.name}</h3>
                  {flow.description && (
                    <p className="text-sm text-gray-600 mt-1">{flow.description}</p>
                  )}
                </div>
                <span
                  className={`px-2 py-1 text-xs font-medium rounded-full ${
                    flow.isActive
                      ? "bg-green-100 text-green-800"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {flow.isActive ? "Active" : "Inactive"}
                </span>
              </div>

              <div className="mb-4">
                <p className="text-xs text-gray-500 uppercase tracking-wide">Type</p>
                <p className="text-sm text-gray-900 mt-1 capitalize">{flow.type.replace("-", " ")}</p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <button
                  onClick={() => handleToggleActive(flow.id)}
                  className="text-sm text-gray-600 hover:text-gray-900"
                >
                  {flow.isActive ? (
                    <Pause className="h-4 w-4" />
                  ) : (
                    <Play className="h-4 w-4" />
                  )}
                </button>
                <div className="flex space-x-2">
                  <Link
                    href={`/dashboard/flows/${flow.id}`}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <Edit className="h-4 w-4" />
                  </Link>
                  <button className="text-gray-400 hover:text-red-600">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


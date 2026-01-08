"use client";

import { useState } from "react";
import { Plus, Trash2, Save } from "lucide-react";
import { CallFlow } from "@/lib/types/flow";

interface FlowBuilderProps {
  flow: CallFlow;
  onSave: (flow: CallFlow) => void;
}

export default function FlowBuilder({ flow, onSave }: FlowBuilderProps) {
  const [name, setName] = useState(flow.name);
  const [description, setDescription] = useState(flow.description || "");
  const [type, setType] = useState(flow.type);
  const [configuration, setConfiguration] = useState(flow.configuration);

  const handleSave = () => {
    onSave({
      ...flow,
      name,
      description,
      type,
      configuration,
      updatedAt: new Date(),
    });
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Flow Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
            placeholder="Enter flow name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
            placeholder="Enter flow description"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Flow Type
          </label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as any)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
          >
            <option value="forward">Forward</option>
            <option value="round-robin">Round Robin</option>
            <option value="ivr">IVR</option>
            <option value="voicemail">Voicemail</option>
            <option value="reject">Reject</option>
          </select>
        </div>

        <div className="border-t pt-4">
          <p className="text-sm text-gray-600 mb-4">
            Flow builder UI would go here. This is a simplified version.
          </p>
          <p className="text-xs text-gray-500">
            In production, this would include a drag-and-drop interface for building call flows.
          </p>
        </div>

        <div className="flex justify-end space-x-3 pt-4">
          <button
            onClick={handleSave}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90"
          >
            <Save className="h-4 w-4 mr-2" />
            Save Flow
          </button>
        </div>
      </div>
    </div>
  );
}


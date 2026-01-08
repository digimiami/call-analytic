"use client";

import { useState } from "react";
import { Plus, Edit, Trash2 } from "lucide-react";

interface Client {
  id: string;
  name: string;
  email: string;
  status: "active" | "inactive";
}

export default function ClientPortal() {
  const [clients, setClients] = useState<Client[]>([]);

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Client Portal</h3>
          <p className="text-sm text-gray-600 mt-1">
            Manage your clients and their access to the platform (Agency plan only).
          </p>
        </div>
        <button className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90">
          <Plus className="h-4 w-4 mr-2" />
          Add Client
        </button>
      </div>

      {clients.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-600 mb-4">No clients added yet.</p>
          <button className="text-sm text-primary hover:text-primary/90 font-medium">
            Add your first client →
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {clients.map((client) => (
            <div
              key={client.id}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
            >
              <div>
                <h4 className="text-base font-medium text-gray-900">{client.name}</h4>
                <p className="text-sm text-gray-600">{client.email}</p>
              </div>
              <div className="flex items-center space-x-2">
                <span
                  className={`px-2 py-1 text-xs font-medium rounded-full ${
                    client.status === "active"
                      ? "bg-green-100 text-green-800"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {client.status}
                </span>
                <button className="text-gray-400 hover:text-gray-600">
                  <Edit className="h-4 w-4" />
                </button>
                <button className="text-gray-400 hover:text-red-600">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


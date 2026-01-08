"use client";

import { useState } from "react";
import { Save, ExternalLink } from "lucide-react";

interface Integration {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  configured: boolean;
}

export default function IntegrationSettings() {
  const [integrations, setIntegrations] = useState<Integration[]>([
    {
      id: "twilio",
      name: "Twilio",
      description: "Connect your Twilio account for phone number management",
      enabled: false,
      configured: false,
    },
    {
      id: "google-ads",
      name: "Google Ads",
      description: "Sync call data with Google Ads for conversion tracking",
      enabled: false,
      configured: false,
    },
    {
      id: "microsoft-ads",
      name: "Microsoft Ads",
      description: "Track calls from Microsoft Ads campaigns",
      enabled: false,
      configured: false,
    },
    {
      id: "zapier",
      name: "Zapier",
      description: "Automate workflows with Zapier integrations",
      enabled: false,
      configured: false,
    },
  ]);

  const handleToggle = (id: string) => {
    setIntegrations(
      integrations.map((int) =>
        int.id === id ? { ...int, enabled: !int.enabled } : int
      )
    );
  };

  const handleConfigure = (id: string) => {
    // TODO: Open configuration modal or navigate to setup page
    console.log(`Configure ${id}`);
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Integrations</h3>
      <div className="space-y-4">
        {integrations.map((integration) => (
          <div
            key={integration.id}
            className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
          >
            <div className="flex-1">
              <div className="flex items-center space-x-3">
                <h4 className="text-base font-medium text-gray-900">{integration.name}</h4>
                {integration.configured && (
                  <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                    Configured
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-600 mt-1">{integration.description}</p>
            </div>
            <div className="flex items-center space-x-3 ml-4">
              {integration.configured ? (
                <button
                  onClick={() => handleConfigure(integration.id)}
                  className="text-sm text-primary hover:text-primary/90 font-medium"
                >
                  Configure
                  <ExternalLink className="h-3 w-3 inline-block ml-1" />
                </button>
              ) : (
                <button
                  onClick={() => handleConfigure(integration.id)}
                  className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                >
                  Set Up
                </button>
              )}
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={integration.enabled}
                  onChange={() => handleToggle(integration.id)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


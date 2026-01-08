"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { format } from "date-fns";
import CallPlayer from "@/components/dashboard/CallPlayer";
import { Call } from "@/lib/types/call";
import { Phone, PhoneOff, Voicemail, X, Clock, Tag, FileText } from "lucide-react";

export default function CallDetailPage() {
  const params = useParams();
  const [call, setCall] = useState<Call | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Replace with actual API call
    // Fetch call details by ID
    setLoading(false);
    // Mock data for now
    setCall(null);
  }, [params.id]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!call) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Call not found.</p>
      </div>
    );
  }

  const getStatusIcon = (status: Call["status"]) => {
    switch (status) {
      case "answered":
        return <Phone className="h-5 w-5 text-green-600" />;
      case "missed":
        return <PhoneOff className="h-5 w-5 text-red-600" />;
      case "voicemail":
        return <Voicemail className="h-5 w-5 text-yellow-600" />;
      case "rejected":
        return <X className="h-5 w-5 text-gray-600" />;
      default:
        return <Phone className="h-5 w-5 text-gray-400" />;
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Call Details</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                {getStatusIcon(call.status)}
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">{call.callerNumber}</h2>
                  {call.callerName && (
                    <p className="text-sm text-gray-600">{call.callerName}</p>
                  )}
                </div>
              </div>
              <span className="px-3 py-1 text-sm font-medium rounded-full bg-gray-100 text-gray-800 capitalize">
                {call.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-sm text-gray-500">To Number</p>
                <p className="text-base font-medium text-gray-900">{call.phoneNumber}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Duration</p>
                <p className="text-base font-medium text-gray-900">
                  {call.duration ? `${Math.floor(call.duration / 60)}:${(call.duration % 60).toString().padStart(2, "0")}` : "-"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Date & Time</p>
                <p className="text-base font-medium text-gray-900">
                  {format(call.createdAt, "MMM d, yyyy 'at' h:mm a")}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Source</p>
                <p className="text-base font-medium text-gray-900">{call.source || "-"}</p>
              </div>
            </div>

            {call.campaign && (
              <div className="mb-4">
                <p className="text-sm text-gray-500">Campaign</p>
                <p className="text-base font-medium text-gray-900">{call.campaign}</p>
              </div>
            )}

            {call.keyword && (
              <div className="mb-4">
                <p className="text-sm text-gray-500">Keyword</p>
                <p className="text-base font-medium text-gray-900">{call.keyword}</p>
              </div>
            )}

            {call.disposition && (
              <div className="mb-4">
                <p className="text-sm text-gray-500">Disposition</p>
                <p className="text-base font-medium text-gray-900">{call.disposition}</p>
              </div>
            )}

            {call.notes && (
              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-500 mb-2">Notes</p>
                <p className="text-base text-gray-900">{call.notes}</p>
              </div>
            )}
          </div>

          {call.recordingUrl && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recording</h3>
              <CallPlayer recordingUrl={call.recordingUrl} />
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 rounded-md transition-colors">
                <Tag className="h-4 w-4 inline-block mr-2" />
                Update Disposition
              </button>
              <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 rounded-md transition-colors">
                <FileText className="h-4 w-4 inline-block mr-2" />
                Add Note
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


"use client";

import { useState, useEffect } from "react";
import { Search, Filter, Calendar } from "lucide-react";
import CallsTable from "@/components/dashboard/CallsTable";
import { Call } from "@/lib/types/call";

export default function CallsPage() {
  const [calls, setCalls] = useState<Call[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  useEffect(() => {
    // TODO: Replace with actual API call
    setLoading(false);
    setCalls([]);
  }, []);

  const filteredCalls = calls.filter((call) => {
    const matchesSearch =
      call.callerNumber.includes(searchTerm) ||
      call.phoneNumber.includes(searchTerm) ||
      (call.source && call.source.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = statusFilter === "all" || call.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Calls</h1>
        <p className="mt-1 text-sm text-gray-600">
          View and manage all incoming calls tracked by your numbers.
        </p>
      </div>

      <div className="mb-6 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search calls by number or source..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-md w-full focus:ring-primary focus:border-primary"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
        >
          <option value="all">All Status</option>
          <option value="answered">Answered</option>
          <option value="missed">Missed</option>
          <option value="voicemail">Voicemail</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <p className="text-gray-600">Loading calls...</p>
        </div>
      ) : (
        <CallsTable calls={filteredCalls} />
      )}
    </div>
  );
}


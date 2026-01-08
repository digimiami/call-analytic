"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Search } from "lucide-react";
import NumberCard from "@/components/dashboard/NumberCard";
import { PhoneNumber } from "@/lib/types/number";

export default function NumbersPage() {
  const [numbers, setNumbers] = useState<PhoneNumber[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    // TODO: Replace with actual API call
    // For now, using mock data
    setLoading(false);
    setNumbers([]); // Empty initially - replace with API call
  }, []);

  const filteredNumbers = numbers.filter(
    (num) =>
      num.number.includes(searchTerm) ||
      num.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (num.assignedTo && num.assignedTo.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Phone Numbers</h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage your tracking phone numbers and configurations.
          </p>
        </div>
        <Link
          href="/dashboard/numbers/new"
          className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Number
        </Link>
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search numbers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-md w-full max-w-md focus:ring-primary focus:border-primary"
          />
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <p className="text-gray-600">Loading numbers...</p>
        </div>
      ) : filteredNumbers.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <p className="text-gray-600 mb-4">No phone numbers found.</p>
          <Link
            href="/dashboard/numbers/new"
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Your First Number
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNumbers.map((number) => (
            <NumberCard key={number.id} number={number} />
          ))}
        </div>
      )}
    </div>
  );
}


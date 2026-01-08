"use client";

import { useState } from "react";
import ReportsFilters from "@/components/dashboard/ReportsFilters";
import ReportChart from "@/components/dashboard/ReportChart";
import ExportOptions from "@/components/dashboard/ExportOptions";

export default function ReportsPage() {
  const [startDate, setStartDate] = useState(new Date(Date.now() - 30 * 24 * 60 * 60 * 1000));
  const [endDate, setEndDate] = useState(new Date());

  // Sample data - replace with actual API data
  const callVolumeData = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    return {
      name: date.toLocaleDateString("en-US", { weekday: "short" }),
      calls: Math.floor(Math.random() * 100) + 50,
    };
  });

  const sourceData = [
    { name: "Google Ads", calls: 234 },
    { name: "Organic", calls: 189 },
    { name: "Direct", calls: 145 },
    { name: "Social Media", calls: 98 },
  ];

  const handleDateRangeChange = (start: Date, end: Date) => {
    setStartDate(start);
    setEndDate(end);
    // TODO: Fetch new data based on date range
  };

  const handleExportCSV = () => {
    // TODO: Implement CSV export
    console.log("Exporting to CSV...");
  };

  const handleExportPDF = () => {
    // TODO: Implement PDF export
    console.log("Exporting to PDF...");
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Reports</h1>
        <p className="mt-1 text-sm text-gray-600">
          Analyze your call tracking data with comprehensive reports and insights.
        </p>
      </div>

      <ReportsFilters
        onDateRangeChange={handleDateRangeChange}
        onExport={handleExportCSV}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <ReportChart
          type="line"
          data={callVolumeData}
          dataKey="calls"
          title="Call Volume Trend"
        />
        <ReportChart
          type="bar"
          data={sourceData}
          dataKey="calls"
          title="Calls by Source"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Call Detail Report</h3>
          <p className="text-sm text-gray-600 mb-4">
            Detailed breakdown of all calls within the selected date range.
          </p>
          <button className="text-sm text-primary hover:text-primary/90 font-medium">
            View Report →
          </button>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Answered vs Unanswered</h3>
          <p className="text-sm text-gray-600 mb-4">
            Compare answered and missed calls to measure engagement.
          </p>
          <button className="text-sm text-primary hover:text-primary/90 font-medium">
            View Report →
          </button>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Day of Week Trends</h3>
          <p className="text-sm text-gray-600 mb-4">
            Identify which days generate the most call volume.
          </p>
          <button className="text-sm text-primary hover:text-primary/90 font-medium">
            View Report →
          </button>
        </div>
      </div>

      <div className="mt-6">
        <ExportOptions onExportCSV={handleExportCSV} onExportPDF={handleExportPDF} />
      </div>
    </div>
  );
}


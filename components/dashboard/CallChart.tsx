"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface CallChartProps {
  data?: Array<{ date: string; calls: number; answered: number }>;
}

export default function CallChart({ data }: CallChartProps) {
  // Sample data if none provided
  const chartData =
    data ||
    Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - i));
      return {
        date: date.toLocaleDateString("en-US", { weekday: "short" }),
        calls: Math.floor(Math.random() * 100) + 50,
        answered: Math.floor(Math.random() * 80) + 40,
      };
    });

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Call Volume (Last 7 Days)</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="calls" fill="#3b82f6" name="Total Calls" />
          <Bar dataKey="answered" fill="#10b981" name="Answered" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}


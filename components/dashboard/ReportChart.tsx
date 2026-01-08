"use client";

import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

interface ReportChartProps {
  type: "line" | "bar";
  data: Array<Record<string, any>>;
  dataKey: string;
  title?: string;
}

export default function ReportChart({ type, data, dataKey, title }: ReportChartProps) {
  const ChartComponent = type === "line" ? LineChart : BarChart;
  const DataComponent = type === "line" ? Line : Bar;

  return (
    <div className="bg-white rounded-lg shadow p-6">
      {title && <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>}
      <ResponsiveContainer width="100%" height={300}>
        <ChartComponent data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <DataComponent type="monotone" dataKey={dataKey} stroke="#3b82f6" fill="#3b82f6" />
        </ChartComponent>
      </ResponsiveContainer>
    </div>
  );
}


import { Call } from "@/lib/types/call";

export interface ReportData {
  totalCalls: number;
  answeredCalls: number;
  missedCalls: number;
  averageDuration: number;
  callsBySource: Record<string, number>;
  callsByDay: Record<string, number>;
}

export function generateReportData(calls: Call[]): ReportData {
  const totalCalls = calls.length;
  const answeredCalls = calls.filter((c) => c.status === "answered").length;
  const missedCalls = calls.filter((c) => c.status === "missed").length;
  
  const totalDuration = calls
    .filter((c) => c.duration)
    .reduce((sum, c) => sum + (c.duration || 0), 0);
  const callsWithDuration = calls.filter((c) => c.duration).length;
  const averageDuration = callsWithDuration > 0 ? totalDuration / callsWithDuration : 0;

  const callsBySource: Record<string, number> = {};
  calls.forEach((call) => {
    const source = call.source || "Unknown";
    callsBySource[source] = (callsBySource[source] || 0) + 1;
  });

  const callsByDay: Record<string, number> = {};
  calls.forEach((call) => {
    const day = new Date(call.createdAt).toLocaleDateString("en-US", { weekday: "long" });
    callsByDay[day] = (callsByDay[day] || 0) + 1;
  });

  return {
    totalCalls,
    answeredCalls,
    missedCalls,
    averageDuration,
    callsBySource,
    callsByDay,
  };
}

export function exportToCSV(data: any[], filename: string) {
  if (data.length === 0) return;

  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(","),
    ...data.map((row) => headers.map((header) => row[header] || "").join(",")),
  ].join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);
  link.setAttribute("href", url);
  link.setAttribute("download", filename);
  link.style.visibility = "hidden";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}


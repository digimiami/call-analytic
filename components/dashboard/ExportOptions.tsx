"use client";

import { Download, FileText, FileSpreadsheet } from "lucide-react";

interface ExportOptionsProps {
  onExportCSV?: () => void;
  onExportPDF?: () => void;
}

export default function ExportOptions({ onExportCSV, onExportPDF }: ExportOptionsProps) {
  return (
    <div className="bg-white rounded-lg shadow p-4">
      <h4 className="text-sm font-medium text-gray-900 mb-3">Export Report</h4>
      <div className="flex space-x-2">
        {onExportCSV && (
          <button
            onClick={onExportCSV}
            className="flex-1 inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
          >
            <FileSpreadsheet className="h-4 w-4 mr-2" />
            CSV
          </button>
        )}
        {onExportPDF && (
          <button
            onClick={onExportPDF}
            className="flex-1 inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
          >
            <FileText className="h-4 w-4 mr-2" />
            PDF
          </button>
        )}
      </div>
    </div>
  );
}


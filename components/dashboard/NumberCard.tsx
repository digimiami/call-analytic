import Link from "next/link";
import { Phone, MoreVertical, Edit } from "lucide-react";
import { PhoneNumber } from "@/lib/types/number";

interface NumberCardProps {
  number: PhoneNumber;
}

export default function NumberCard({ number }: NumberCardProps) {
  const statusColors = {
    active: "bg-green-100 text-green-800",
    inactive: "bg-gray-100 text-gray-800",
    pending: "bg-yellow-100 text-yellow-800",
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-4">
          <div className="p-3 bg-primary/10 rounded-lg">
            <Phone className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{number.number}</h3>
            <p className="text-sm text-gray-600 mt-1">
              {number.country} • {number.type === "local" ? "Local" : "Toll-Free"}
            </p>
            {number.assignedTo && (
              <p className="text-sm text-gray-500 mt-1">Assigned to: {number.assignedTo}</p>
            )}
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <span
            className={`px-2 py-1 text-xs font-medium rounded-full ${statusColors[number.status]}`}
          >
            {number.status.charAt(0).toUpperCase() + number.status.slice(1)}
          </span>
          <Link
            href={`/dashboard/numbers/${number.id}`}
            className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <Edit className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}


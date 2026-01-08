"use client";

import { useState } from "react";
import { Play, Pause } from "lucide-react";

interface CallPlayerProps {
  recordingUrl?: string;
}

export default function CallPlayer({ recordingUrl }: CallPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  if (!recordingUrl) {
    return (
      <div className="bg-gray-50 rounded-lg p-6 text-center">
        <p className="text-gray-600">No recording available for this call.</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 rounded-lg p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-3 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors"
          >
            {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
          </button>
          <div>
            <p className="text-sm font-medium text-gray-900">Call Recording</p>
            <p className="text-xs text-gray-500">Click to play/pause</p>
          </div>
        </div>
      </div>
      <audio src={recordingUrl} className="w-full mt-4" />
    </div>
  );
}


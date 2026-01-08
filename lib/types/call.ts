export interface Call {
  id: string;
  phoneNumber: string;
  callerNumber: string;
  callerName?: string;
  status: "answered" | "missed" | "voicemail" | "rejected";
  duration?: number;
  recordingUrl?: string;
  source?: string;
  campaign?: string;
  keyword?: string;
  disposition?: string;
  notes?: string;
  createdAt: Date;
}


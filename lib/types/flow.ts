export interface CallFlow {
  id: string;
  name: string;
  description?: string;
  type: "forward" | "round-robin" | "ivr" | "voicemail" | "reject";
  configuration: Record<string, any>;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface FlowNode {
  id: string;
  type: string;
  position: { x: number; y: number };
  data: Record<string, any>;
}


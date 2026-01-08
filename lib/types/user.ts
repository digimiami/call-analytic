export type PlanType = "starter" | "pro" | "agency";

export interface User {
  id: string;
  email: string;
  name: string;
  plan: PlanType;
  createdAt: Date;
  updatedAt: Date;
}


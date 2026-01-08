export interface PhoneNumber {
  id: string;
  number: string;
  country: string;
  type: "local" | "toll-free";
  status: "active" | "inactive" | "pending";
  assignedTo?: string;
  createdAt: Date;
  updatedAt: Date;
}


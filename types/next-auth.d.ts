import { PlanType } from "@/lib/types/user";
import NextAuth from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      email: string;
      name: string;
      plan: PlanType;
    };
  }

  interface User {
    id: string;
    email: string;
    name: string;
    plan: PlanType;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    plan: PlanType;
  }
}


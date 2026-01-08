import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // TODO: Replace with actual database query
  // Fetch phone numbers for the authenticated user
  return NextResponse.json([]);
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await request.json();

    // TODO: Replace with actual database insert
    // Validate data
    // Create phone number in database
    // Return created number

    return NextResponse.json({
      id: "1",
      ...data,
      status: "active",
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create number" }, { status: 500 });
  }
}


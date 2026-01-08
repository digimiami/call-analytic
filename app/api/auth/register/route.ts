import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { name, email, password } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: "Password must be at least 8 characters" },
        { status: 400 }
      );
    }

    // TODO: Replace with actual database registration
    // - Hash password with bcrypt
    // - Check if email already exists
    // - Create user in database
    // - Return user data (without password)

    // For now, just return success
    return NextResponse.json({
      message: "Registration successful",
      user: {
        name,
        email,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Registration failed" },
      { status: 500 }
    );
  }
}


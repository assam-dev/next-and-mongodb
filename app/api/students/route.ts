
import connectDB from "@/app/lib/mondodb";
import Student from "@/app/models/Student";
import { NextResponse } from "next/server";


export async function GET() {
  try {
    // Connect to MongoDB
    await connectDB();

    // Get all students
    const students = await Student.find().sort({
      createdAt: -1,
    });

    // Return students
    return NextResponse.json({
      success: true,
      students,
    });

  } catch (error) {
    console.error("Fetch Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch students",
      },
      { status: 500 }
    );
  }
}


export async function POST(request: Request) {
  try {
    // Connect to database
    await connectDB();

    // Receive data from form
    const body = await request.json();

    const { name, email, age, course } = body;

    // Basic validation
    if (!name || !email || !age || !course) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    // Save student
    const student = await Student.create({
      name,
      email,
      age: Number(age),
      course,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Student added successfully!",
        student,
      },
      { status: 201 }
    );

  } catch (error: any) {
    console.error("Student API Error:", error);

    if (error.code === 11000) {
      return NextResponse.json(
        { message: "This email already exists!" },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 }
    );
  }
}

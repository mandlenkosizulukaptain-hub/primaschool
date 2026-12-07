import { NextResponse } from "next/server";
import { prisma } from "../../../prisma/lib/prisma";

export async function GET() {
  const students = await prisma.students.findMany({
    orderBy: { student_id: "asc" },
  });

  return NextResponse.json(students);
}

export async function POST(request: Request) {
  const data = await request.json();

  if (!Number.isInteger(data.student_id) || data.student_id <= 0) {
    return NextResponse.json(
      { error: "student_id must be a positive whole number" },
      { status: 400 }
    );
  }

  try {
    const newStudent = await prisma.students.create({
      data: {
        student_id: data.student_id,
        first_name: data.first_name,
        surname: data.surname,
        age: data.age,
        email: data.email,
      },
    });

    return NextResponse.json(newStudent, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Could not add student" },
      { status: 500 }
    );
  }
}
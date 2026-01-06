import { NextResponse } from "next/server";

export interface ICourse {
  courseId: string;
  title: string;
  instructor: string;
  price: number;
  category: string;
  image: string;
  description: string;
  duration: string;
}

const courses: ICourse[] = [
  {
    courseId: "c001",
    title: "React for Beginners",
    instructor: "John Doe",
    price: 3500,
    category: "Web Development",
    image: "https://picsum.photos/300/200?random=1",
    description: "Learn React from scratch",
    duration: "12 hours",
  },
  {
    courseId: "c002",
    title: "Next.js Masterclass",
    instructor: "Jane Smith",
    price: 5200,
    category: "Web Development",
    image: "https://picsum.photos/300/200?random=2",
    description: "Build full-stack apps with Next.js",
    duration: "18 hours",
  },
  {
    courseId: "c003",
    title: "UI/UX Design Fundamentals",
    instructor: "Alex Rana",
    price: 2800,
    category: "Design",
    image: "https://picsum.photos/300/200?random=3",
    description: "Design beautiful user experiences",
    duration: "10 hours",
  },
  {
    courseId: "c004",
    title: "Python for Data Science",
    instructor: "Sara Khan",
    price: 4800,
    category: "Data Science",
    image: "https://picsum.photos/300/200?random=4",
    description: "Data analysis with Python",
    duration: "15 hours",
  },
];

export async function GET() {
  try {
    return NextResponse.json(
      {
        message: "Courses fetched successfully",
        success: true,
        courses,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        message: "Internal Server Error",
        success: false,
      },
      { status: 500 }
    );
  }
}

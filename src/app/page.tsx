"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import { ICourse } from "./api/v1/courses/route";

export default function CourseListing() {
  const [courses, setCourses] = useState<ICourse[]>([]);

  const fetchCourses = async () => {
    try {
      const response = await axios.get("/api/v1/courses");
      setCourses(response.data.courses);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-8">
      <h1 className="text-3xl font-bold text-center mb-8">
        🎓 Course Listing
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {courses.map((course) => (
          <div
            key={course.courseId}
            className="bg-white rounded-xl shadow-md hover:shadow-lg transition duration-300"
          >
            <img
              src={course.image}
              alt={course.title}
              className="w-full h-40 object-cover rounded-t-xl"
            />

            <div className="p-4">
              <h3 className="text-lg font-semibold mb-1">
                {course.title}
              </h3>

              <p className="text-sm text-gray-600 mb-2">
                {course.description}
              </p>

              <p className="text-sm text-gray-500">
                Instructor: {course.instructor}
              </p>

              <p className="text-sm text-gray-500 mb-2">
                Duration: {course.duration}
              </p>

              <div className="flex items-center justify-between mt-3">
                <span className="text-lg font-bold text-gray-900">
                  Rs. {course.price}
                </span>

                <button className="bg-black text-white px-4 py-2 rounded-md text-sm hover:bg-gray-800 transition">
                  Enroll Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

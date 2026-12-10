
"use client";

import { useEffect, useState } from "react";

interface Student {
  _id: string;
  name: string;
  email: string;
  age: number;
  course: string;
}

async function getStudents(): Promise<Student[]> {
  const response = await fetch("/api/students");

  if (!response.ok) {
    throw new Error("Failed to fetch students");
  }

  const result = await response.json();

  return result.students;
}

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    course: "",
  });

  const [students, setStudents] = useState<Student[]>([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Load students when page opens
  useEffect(() => {
    getStudents()
      .then(setStudents)
      .catch(() => setMessage("Failed to load students"));
  }, []);

  // Handle input changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Add student
  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/students", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      setMessage("Student added successfully!");

      setFormData({
        name: "",
        email: "",
        age: "",
        course: "",
      });

      // Refresh student list
      const updatedStudents = await getStudents();
      setStudents(updatedStudents);

    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-3xl mx-auto">

        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Student Management System
        </h1>

        {/* Add Student Form */}

        <div className="bg-white p-6 rounded-xl shadow mb-8">

          <h2 className="text-xl font-bold mb-4 text-gray-800">
            Add New Student
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">

            <input
              type="text"
              name="name"
              placeholder="Student Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full border p-3 rounded-lg text-gray-900"
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full border p-3 rounded-lg text-gray-900"
            />

            <input
              type="number"
              name="age"
              placeholder="Age"
              value={formData.age}
              onChange={handleChange}
              min="1"
              required
              className="w-full border p-3 rounded-lg text-gray-900"
            />

            <input
              type="text"
              name="course"
              placeholder="Course"
              value={formData.course}
              onChange={handleChange}
              required
              className="w-full border p-3 rounded-lg text-gray-900"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Saving..." : "Add Student"}
            </button>

          </form>

          {message && (
            <p className="mt-4 text-center text-green-600">
              {message}
            </p>
          )}

        </div>

        {/* Students List */}

        <div className="bg-white p-6 rounded-xl shadow">

          <h2 className="text-xl font-bold mb-4 text-gray-800">
            All Students ({students.length})
          </h2>

          {students.length === 0 ? (
            <p className="text-gray-500">
              No students found.
            </p>
          ) : (
            <div className="space-y-3">

              {students.map((student) => (

                <div
                  key={student._id}
                  className="border rounded-lg p-4"
                >

                  <h3 className="font-bold text-lg text-gray-800">
                    {student.name}
                  </h3>

                  <p className="text-gray-600">
                    Email: {student.email}
                  </p>

                  <p className="text-gray-600">
                    Age: {student.age}
                  </p>

                  <p className="text-gray-600">
                    Course: {student.course}
                  </p>

                </div>

              ))}

            </div>
          )}

        </div>

      </div>

    </main>
  );
}

"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [students, setStudents] = useState<any[]>([]);
  const [studentId, setStudentId] = useState("");
  const [firstName, setFirstName] = useState("");
  const [surname, setSurname] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");

  async function loadStudents() {
    const response = await fetch("/api/students");
    setStudents(await response.json());
  }

  useEffect(() => {
    loadStudents();
  }, []);

  async function addStudent(e: any) {
    e.preventDefault();

    const response = await fetch("/api/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        student_id: Number(studentId),
        first_name: firstName,
        surname: surname,
        age: age ? Number(age) : null,
        email,
      }),
    });

    if (!response.ok) {
      alert(`Could not add student (error ${response.status})`);
      return;
    }

    setStudentId("");
    setFirstName("");
    setSurname("");
    setAge("");
    setEmail("");
    loadStudents();
  }

  return (
    <main>
      <h1>Student Management</h1>
      <form onSubmit={addStudent}>
        <input type="number" required value={studentId}
          onChange={(e) => setStudentId(e.target.value)} placeholder="Student ID" />
        <input value={firstName}
          onChange={(e) => setFirstName(e.target.value)} placeholder="First name" />
        <input value={surname}
          onChange={(e) => setSurname(e.target.value)} placeholder="Surname" />
        <input type="number" value={age}
          onChange={(e) => setAge(e.target.value)} placeholder="Age" />
        <input type="email" value={email}
          onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
        <button type="submit">Add Student</button>
      </form>

      {students.map((student) => (
        <p key={student.student_id}>
          {student.student_id}. {student.first_name} {student.surname} - {student.email}
        </p>
      ))}
    </main>
  );
}
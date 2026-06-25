import React, { useEffect, useState } from "react";
import Card from "../../components/Card";
import EmptyState from "../../components/EmptyState";
import Screen from "../../components/Screen";
import api from "../../services/api";
import { asList } from "../../utils/data";

export default function ManageStudentsScreen() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    api.get("/students/").then(({ data }) => setStudents(asList(data))).catch(() => {});
  }, []);

  return (
    <Screen title="Manage Students" eyebrow="Admin">
      {students.length === 0 ? <EmptyState title="No students found" /> : null}
      <div className="grid">
        {students.map((student) => (
          <Card key={student.student_id}>
            <h3>{student.name}</h3>
            <p className="muted">{student.email}</p>
            <p>{student.department} · Semester {student.semester}</p>
            <span className="pill">{student.enrollment_number}</span>
          </Card>
        ))}
      </div>
    </Screen>
  );
}

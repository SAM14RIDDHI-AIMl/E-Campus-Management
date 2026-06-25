import React, { useEffect, useState } from "react";
import Card from "../../components/Card";
import EmptyState from "../../components/EmptyState";
import Screen from "../../components/Screen";
import api from "../../services/api";
import { asList } from "../../utils/data";

export default function ManageTeachersScreen() {
  const [teachers, setTeachers] = useState([]);

  useEffect(() => {
    api.get("/faculty/").then(({ data }) => setTeachers(asList(data))).catch(() => {});
  }, []);

  return (
    <Screen title="Manage Teachers" eyebrow="Admin">
      {teachers.length === 0 ? <EmptyState title="No teachers found" /> : null}
      <div className="grid">
        {teachers.map((teacher) => (
          <Card key={teacher.faculty_id}>
            <h3>{teacher.name}</h3>
            <p className="muted">{teacher.email}</p>
            <p>{teacher.department}</p>
            <span className="pill">{teacher.designation}</span>
          </Card>
        ))}
      </div>
    </Screen>
  );
}

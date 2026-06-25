import React, { useEffect, useState } from "react";
import Card from "../../components/Card";
import EmptyState from "../../components/EmptyState";
import PrimaryButton from "../../components/PrimaryButton";
import Screen from "../../components/Screen";
import StatusMessage from "../../components/StatusMessage";
import api from "../../services/api";
import { asList, getErrorMessage } from "../../utils/data";

export default function MarkAttendanceScreen() {
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [subjectId, setSubjectId] = useState("");
  const [attendance, setAttendance] = useState({});
  const [status, setStatus] = useState({ type: "", message: "" });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get("/students/").then(({ data }) => setStudents(asList(data))).catch(() => {});
    api.get("/subjects/").then(({ data }) => {
      const list = asList(data);
      setSubjects(list);
      setSubjectId(String(list[0]?.subject_id || ""));
    }).catch(() => {});
  }, []);

  const toggle = (studentId) => {
    setAttendance((current) => ({ ...current, [studentId]: current[studentId] === "present" ? "absent" : "present" }));
  };

  async function submit() {
    setSaving(true);
    setStatus({ type: "", message: "" });
    try {
      await api.post("/attendance/mark/", { subject_id: subjectId, records: attendance });
      setStatus({ type: "success", message: "Attendance saved successfully." });
    } catch (error) {
      setStatus({ type: "error", message: getErrorMessage(error) });
    } finally {
      setSaving(false);
    }
  }

  return (
    <Screen title="Mark Attendance" eyebrow="Faculty">
      <Card>
        <label className="field">
          <span>Subject</span>
          <select className="select" value={subjectId} onChange={(event) => setSubjectId(event.target.value)}>
            {subjects.map((subject) => (
              <option key={subject.subject_id} value={subject.subject_id}>
                {subject.subject_name} · Semester {subject.semester}
              </option>
            ))}
          </select>
        </label>
      </Card>
      {students.length === 0 ? <EmptyState title="No students found" /> : null}
      <div className="list">
        {students.map((student) => {
          const value = attendance[student.student_id] || "absent";
          return (
            <Card key={student.student_id}>
              <div className="row">
                <div>
                  <h3>{student.name}</h3>
                  <p className="muted">{student.enrollment_number} · {student.department} · Semester {student.semester}</p>
                </div>
                <button className={`button ${value === "present" ? "" : "secondary"}`} type="button" onClick={() => toggle(student.student_id)}>
                  {value}
                </button>
              </div>
            </Card>
          );
        })}
      </div>
      <StatusMessage message={status.message} type={status.type || "error"} />
      <PrimaryButton title="Submit attendance" loading={saving} disabled={!subjectId || Object.keys(attendance).length === 0} onPress={submit} />
    </Screen>
  );
}

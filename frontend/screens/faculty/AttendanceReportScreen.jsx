import React, { useEffect, useState } from "react";
import Card from "../../components/Card";
import EmptyState from "../../components/EmptyState";
import Screen from "../../components/Screen";
import api from "../../services/api";
import { asList } from "../../utils/data";

export default function AttendanceReportScreen() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    api.get("/attendance/reports/").then(({ data }) => setReports(asList(data))).catch(() => {});
  }, []);

  return (
    <Screen title="Attendance Reports" eyebrow="Faculty">
      {reports.length === 0 ? <EmptyState title="No reports available" /> : null}
      <div className="grid">
        {reports.map((report) => (
          <Card key={`${report.student_id}-${report.subject_id}`} className="stat-card">
            <strong>{report.percentage}%</strong>
            <span>{report.student_name}</span>
            <p className="muted">{report.subject_name}</p>
          </Card>
        ))}
      </div>
    </Screen>
  );
}

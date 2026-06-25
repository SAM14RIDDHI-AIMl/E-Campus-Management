import React, { useEffect, useState } from "react";
import Card from "../../components/Card";
import Screen from "../../components/Screen";
import api from "../../services/api";

export default function StudentHomeScreen({ navigate }) {
  const [summary, setSummary] = useState({ percentage: 0, notifications: 0, internships: 0, placements: 0 });

  useEffect(() => {
    api.get("/attendance/summary/").then(({ data }) => setSummary(data)).catch(() => {});
  }, []);

  return (
    <Screen title="Student Dashboard" eyebrow="Overview">
      <div className="grid">
        <Card className="stat-card">
          <strong>{summary.percentage}%</strong>
          <span>Overall attendance</span>
          {summary.percentage < 75 ? <p className="message error">Low attendance alert. Attend upcoming classes to recover.</p> : null}
        </Card>
        <Card className="stat-card">
          <strong>{summary.notifications}</strong>
          <span>New notifications</span>
        </Card>
        <Card className="stat-card">
          <strong>{summary.internships}</strong>
          <span>Internships open</span>
        </Card>
        <Card className="stat-card">
          <strong>{summary.placements}</strong>
          <span>Placements open</span>
        </Card>
      </div>
      <Card>
        <h2>Quick actions</h2>
        <div className="actions">
          <button className="button secondary" onClick={() => navigate("attendance")} type="button">View attendance</button>
          <button className="button secondary" onClick={() => navigate("internships")} type="button">Explore internships</button>
          <button className="button secondary" onClick={() => navigate("placements")} type="button">Explore placements</button>
        </div>
      </Card>
    </Screen>
  );
}

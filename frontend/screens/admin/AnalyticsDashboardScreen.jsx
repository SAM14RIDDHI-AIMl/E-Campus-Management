import React, { useEffect, useState } from "react";
import Card from "../../components/Card";
import Screen from "../../components/Screen";
import api from "../../services/api";
import { titleize } from "../../utils/data";

export default function AnalyticsDashboardScreen() {
  const [stats, setStats] = useState({ students: 0, faculty: 0, attendance_average: 0, low_attendance: 0 });

  useEffect(() => {
    api.get("/analytics/dashboard/").then(({ data }) => setStats(data)).catch(() => {});
  }, []);

  return (
    <Screen title="Admin Analytics" eyebrow="Campus overview">
      <div className="grid">
        {Object.entries(stats).map(([key, value]) => (
          <Card key={key} className="stat-card">
            <strong>{value}</strong>
            <span>{titleize(key)}</span>
          </Card>
        ))}
      </div>
    </Screen>
  );
}

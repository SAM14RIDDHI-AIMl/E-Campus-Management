import React, { useEffect, useState } from "react";
import Card from "../../components/Card";
import EmptyState from "../../components/EmptyState";
import Screen from "../../components/Screen";
import api from "../../services/api";
import { asList } from "../../utils/data";

export default function AttendanceScreen() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get("/attendance/").then(({ data }) => setItems(asList(data))).catch(() => {});
  }, []);

  return (
    <Screen title="Subject Attendance" eyebrow="Academic progress">
      {items.length === 0 ? <EmptyState title="No attendance yet" message="Attendance records will appear after faculty marks classes." /> : null}
      <div className="grid">
        {items.map((item) => (
          <Card key={`${item.subject_id}-${item.subject_name}`} className="stat-card">
            <strong>{item.percentage}%</strong>
            <span>{item.subject_name}</span>
            <p className="muted">Present: {item.present_count} / {item.total_count}</p>
          </Card>
        ))}
      </div>
    </Screen>
  );
}

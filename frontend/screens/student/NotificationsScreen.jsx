import React, { useEffect, useState } from "react";
import Card from "../../components/Card";
import EmptyState from "../../components/EmptyState";
import Screen from "../../components/Screen";
import api from "../../services/api";
import { asList, formatDate, titleize } from "../../utils/data";

export default function NotificationsScreen() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    api.get("/notifications/").then(({ data }) => setNotifications(asList(data))).catch(() => {});
  }, []);

  return (
    <Screen title="Notifications" eyebrow="Campus updates">
      {notifications.length === 0 ? <EmptyState title="No notifications" /> : null}
      <div className="list">
        {notifications.map((item) => (
          <Card key={item.notification_id}>
            <div className="row">
              <h3>{item.title}</h3>
              <span className="pill">{titleize(item.type)}</span>
            </div>
            <p>{item.description}</p>
            <p className="muted">{formatDate(item.created_at)}</p>
          </Card>
        ))}
      </div>
    </Screen>
  );
}

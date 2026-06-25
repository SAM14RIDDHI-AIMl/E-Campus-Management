import React, { useEffect, useState } from "react";
import Card from "../../components/Card";
import EmptyState from "../../components/EmptyState";
import Screen from "../../components/Screen";
import api from "../../services/api";
import { asList, formatDate, titleize } from "../../utils/data";

export default function CalendarScreen() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    api.get("/calendar/").then(({ data }) => setEvents(asList(data))).catch(() => {});
  }, []);

  return (
    <Screen title="Academic Calendar" eyebrow="Important dates">
      {events.length === 0 ? <EmptyState title="No events scheduled" /> : null}
      <div className="list">
        {events.map((event) => (
          <Card key={event.event_id}>
            <div className="row">
              <h3>{event.title}</h3>
              <span className="pill">{titleize(event.category)}</span>
            </div>
            <p className="muted">{formatDate(event.event_date)}</p>
            <p>{event.description}</p>
          </Card>
        ))}
      </div>
    </Screen>
  );
}

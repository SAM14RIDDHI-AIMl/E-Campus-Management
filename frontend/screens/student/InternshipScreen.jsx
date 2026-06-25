import React, { useEffect, useState } from "react";
import Card from "../../components/Card";
import EmptyState from "../../components/EmptyState";
import Screen from "../../components/Screen";
import api from "../../services/api";
import { asList, formatDate } from "../../utils/data";

export default function InternshipScreen() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get("/internships/").then(({ data }) => setItems(asList(data))).catch(() => {});
  }, []);

  return (
    <Screen title="Internship Opportunities" eyebrow="Career">
      {items.length === 0 ? <EmptyState title="No internships open" /> : null}
      <div className="grid">
        {items.map((item) => (
          <Card key={item.internship_id}>
            <h3>{item.company_name}</h3>
            <p className="muted">{item.role}</p>
            <p><strong>Eligibility:</strong> {item.eligibility}</p>
            <p className="message error">Deadline: {formatDate(item.deadline)}</p>
          </Card>
        ))}
      </div>
    </Screen>
  );
}

import React, { useEffect, useState } from "react";
import Card from "../../components/Card";
import EmptyState from "../../components/EmptyState";
import Screen from "../../components/Screen";
import api from "../../services/api";
import { asList, formatDate } from "../../utils/data";

export default function PlacementScreen() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get("/placements/").then(({ data }) => setItems(asList(data))).catch(() => {});
  }, []);

  return (
    <Screen title="Placement Opportunities" eyebrow="Career">
      {items.length === 0 ? <EmptyState title="No placements open" /> : null}
      <div className="grid">
        {items.map((item) => (
          <Card key={item.placement_id}>
            <h3>{item.company_name}</h3>
            <p className="pill">Package: {item.package}</p>
            <p><strong>Eligibility:</strong> {item.eligibility}</p>
            <p className="message error">Deadline: {formatDate(item.deadline)}</p>
          </Card>
        ))}
      </div>
    </Screen>
  );
}

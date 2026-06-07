import { useEffect, useState } from "react";
import { fetchNotifications } from "../services/api";
import NotificationCard from "../components/NotificationCard";
import { Container, Typography } from "@mui/material";

const PRIORITY_MAP = {
  Placement: 3,
  Result: 2,
  Event: 1
};

export default function PriorityNotifications() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetchNotifications({ limit: 10 })
      .then((data) => {
        const sorted = [...data].sort((a, b) => {
          const weightA = PRIORITY_MAP[a.Type] || 0;
          const weightB = PRIORITY_MAP[b.Type] || 0;

          if (weightA !== weightB) {
            return weightB - weightA;
          }

          return (
            new Date(b.Timestamp) -
            new Date(a.Timestamp)
          );
        });

        setNotifications(sorted.slice(0, 10));
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <Container>
      <Typography variant="h4" sx={{ mb: 2 }}>
        Priority Notifications
      </Typography>

      {notifications.map((n) => (
        <NotificationCard
          key={n.ID}
          notification={n}
        />
      ))}
    </Container>
  );
}
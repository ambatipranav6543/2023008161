import React, { useEffect, useState } from "react";
import { fetchNotifications } from "../services/api";

function AllNotifications() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetchNotifications({ limit: 10 })
      .then(data => setNotifications(data));
  }, []);

  return (
    <div>
      <h1>All Notifications</h1>

      {notifications.map((n) => (
        <div key={n.ID}>
          <h3>{n.Type}</h3>
          <p>{n.Message}</p>
          <small>{n.Timestamp}</small>
        </div>
      ))}
    </div>
  );
}

export default AllNotifications;
import { useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { deleteActivity } from "../api/activities";

export default function ActivityList({ activities, syncActivities }) {
  const { token } = useAuth();
  const [error, setError] = useState(null);

  const handleDelete = async (activityId) => {
    setError(null);
    try {
      await deleteActivity(activityId, token);
      syncActivities();
    } catch (e) {
      setError("Failed to delete activity");
    }
  };
  return (
    <>
      {error && <p role="alert">{error}</p>}
      <ul>
        {activities.map((activity) => (
          <li key={activity.id}>
            <strong> {activity.name}</strong>
            <p>{activity.description}</p>
            {token && (
              <button onClick={() => handleDelete(activity.id)}>Delete</button>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}

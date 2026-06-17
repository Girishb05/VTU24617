import { useState, useEffect } from "react";
import { fetchNotifications } from "../api/notificationApi";
import { getTopNotifications } from "../services/priorityService";
import NotificationCard from "../components/NotificationCard";

function PriorityNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [topCount, setTopCount] = useState(10);
  const [filterType, setFilterType] = useState('All');
  const [isLoading, setIsLoading] = useState(true);
  const [seenIds, setSeenIds] = useState(new Set());

  useEffect(() => {
    const stored = localStorage.getItem('seenNotifications');
    if (stored) {
      try {
        setSeenIds(new Set(JSON.parse(stored)));
      } catch {}
    }
  }, []);

  useEffect(() => {
    async function loadPriorityNotifications() {
      const data = await fetchNotifications();
      const filtered = filterType === 'All' ? data : data.filter((n) => n.Type === filterType);
      const topNotifications = getTopNotifications(filtered, topCount);
      setNotifications(topNotifications);
      setIsLoading(false);
    }

    loadPriorityNotifications();
  }, [topCount, filterType]);

  function markSeen(notification) {
    const id = notification.ID;
    if (!id) return;
    const next = new Set(seenIds);
    next.add(id);
    setSeenIds(next);
    localStorage.setItem('seenNotifications', JSON.stringify(Array.from(next)));
  }

  return (
    <div>
      <h1 className="page-title">Priority Notifications</h1>

      <div className="select-control">
        <label htmlFor="top-count" style={{ display: 'block', marginBottom: 8 }}>Show top</label>
        <select id="top-count" value={topCount} onChange={(e) => setTopCount(Number(e.target.value))}>
          <option value={10}>Top 10</option>
          <option value={50}>Top 50</option>
          <option value={100}>Top 100</option>
         
        </select>
      </div>

      <div style={{ marginTop: 12, marginBottom: 12 }}>
        <label htmlFor="type-filter" style={{ marginRight: 8 }}>Filter type:</label>
        <select id="type-filter" value={filterType} onChange={(e) => setFilterType(e.target.value)}>
          <option value="All">All</option>
          <option value="Placement">Placement</option>
          <option value="Result">Result</option>
          <option value="Event">Event</option>
        </select>
      </div>

      {isLoading ? (
        <p>Loading the priority notifications...</p>
      ) : notifications.length === 0 ? (
        <p>No priority notifications were found.</p>
      ) : (
        <div className="notification-list">
          {notifications.map((item) => (
            <NotificationCard key={item.ID} notification={item} onClick={markSeen} seen={seenIds.has(item.ID)} />
          ))}
        </div>
      )}
    </div>
  );
}

export default PriorityNotifications;
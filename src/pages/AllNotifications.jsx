import { useEffect, useState } from "react";
import { fetchNotifications } from "../api/notificationApi";
import NotificationCard from "../components/NotificationCard";
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';

function AllNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filterType, setFilterType] = useState('All');
  const [seenIds, setSeenIds] = useState(new Set());

  useEffect(() => {
    loadNotifications();
    const stored = localStorage.getItem('seenNotifications');
    if (stored) {
      try {
        setSeenIds(new Set(JSON.parse(stored)));
      } catch {}
    }
  }, []);

  async function loadNotifications() {
    const data = await fetchNotifications();
    setNotifications(data);
    setIsLoading(false);
  }

  function markSeen(notification) {
    const id = notification.ID;
    if (!id) return;
    const next = new Set(seenIds);
    next.add(id);
    setSeenIds(next);
    localStorage.setItem('seenNotifications', JSON.stringify(Array.from(next)));
  }

  const visible = notifications.filter((n) => filterType === 'All' ? true : n.Type === filterType);

  return (
    <div>
      <h1 className="page-title">All Notifications</h1>

      <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', marginBottom: 2 }}>
        <FormControl variant="outlined" size="small">
          <InputLabel id="filter-label">Filter</InputLabel>
          <Select
            labelId="filter-label"
            label="Filter"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <MenuItem value="All">All</MenuItem>
            <MenuItem value="Placement">Placement</MenuItem>
            <MenuItem value="Result">Result</MenuItem>
            <MenuItem value="Event">Event</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {isLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', padding: 4 }}>
          <CircularProgress />
        </Box>
      ) : visible.length === 0 ? (
        <p>No notifications are available right now.</p>
      ) : (
        <div className="notification-list">
          {visible.map((item) => (
            <NotificationCard key={item.ID} notification={item} onClick={markSeen} seen={seenIds.has(item.ID)} />
          ))}
        </div>
      )}
    </div>
  );
}

export default AllNotifications;
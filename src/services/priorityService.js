const priorityWeight = {
  Placement: 3,
  Result: 2,
  Event: 1
};

export function getTopNotifications(notifications, count) {
  return notifications
    .map((item) => ({
      ...item,
      score:
        (priorityWeight[item.Type] || 0) * 100000 +
        new Date(item.Timestamp).getTime()
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, count);
}

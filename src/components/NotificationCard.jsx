function NotificationCard({ notification }) {
  const title = notification.Message || notification.title || "Notification";
  const type = notification.Type || notification.type || "General";
  const timestamp = notification.Timestamp || notification.timestamp;

  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "16px",
        marginBottom: "12px",
        maxWidth: "600px",
        backgroundColor: "#fafafa"
      }}
    >
      <h3 style={{ margin: "0 0 8px" }}>{title}</h3>
      <p style={{ margin: "0 0 6px", color: "#555" }}>
        <strong>Type:</strong> {type}
      </p>
      <p style={{ margin: 0, color: "#777" }}>
        <strong>When:</strong> {timestamp ? new Date(timestamp).toLocaleString() : "Unknown"}
      </p>
    </div>
  );
}

export default NotificationCard;

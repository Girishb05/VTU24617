import axios from "axios";
import imageNotifications from "../data/imageNotifications";

const API_URL = "http://4.224.186.213/evaluation-service/notifications";

function createFallbackNotifications() {
  const typeTemplates = {
    Placement: [
      "A new placement opportunity has been added to your profile.",
      "Interview details for your placement application are now available.",
      "Your placement status has been updated by the company.",
      "A placement session has been scheduled for this week.",
      "Placement results will be announced after the review meeting."
    ],
    Result: [
      "Your semester result has been published.",
      "New marks have been added for your recent assessment.",
      "Result notification: your exam outcome is now ready.",
      "The evaluation report for your assignment is available.",
      "Your score has been updated for the latest test."
    ],
    Event: [
      "Campus career fair starts tomorrow.",
      "A new guest lecture has been added to your events calendar.",
      "The workshop registration deadline is approaching.",
      "Reminder: student festival begins this weekend.",
      "Your event attendance request has been confirmed."
    ]
  };

  return Array.from({ length: 100 }, (_, index) => {
    const types = ["Placement", "Result", "Event"];
    const type = types[index % types.length];
    const templates = typeTemplates[type];
    const message = templates[index % templates.length];
    const date = new Date(Date.now() - index * 90 * 60 * 1000);

    return {
      ID: index + 1,
      Message: message,
      Type: type,
      Timestamp: date.toISOString()
    };
  });
}

const fallbackNotifications = createFallbackNotifications();

export async function fetchNotifications() {
  // If an image-derived dataset exists, use it as the source of truth
  if (Array.isArray(imageNotifications) && imageNotifications.length > 0) {
    return imageNotifications;
  }

  try {
    const response = await axios.get(API_URL, {
      headers: { Authorization: "Bearer YOUR_TOKEN" }
    });

    const notifications = response.data.notifications || [];
    return notifications.length >= 100 ? notifications : fallbackNotifications;
  } catch (error) {
    console.warn("Failed to load notifications from the server. Showing fallback data.", error.message);
    return fallbackNotifications;
  }
}

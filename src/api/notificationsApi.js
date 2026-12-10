import { mockRequest } from "./mockClient.js";
import { readNotifications, writeNotifications } from "./notificationStorage.js";

export function getNotifications() {
  return mockRequest(() =>
    [...readNotifications()].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
  );
}

export function markAsRead(notificationId) {
  return mockRequest(() => {
    const notifications = readNotifications();
    const notification = notifications.find((entry) => entry.id === notificationId);
    if (notification) {
      notification.read = true;
      writeNotifications(notifications);
    }
    return notification;
  });
}

export function markAllAsRead() {
  return mockRequest(() => {
    const notifications = readNotifications().map((entry) => ({ ...entry, read: true }));
    writeNotifications(notifications);
    return notifications;
  });
}

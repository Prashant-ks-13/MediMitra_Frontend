import { useEffect, useState } from "react";
import { getNotifications, markAsRead, markAllAsRead } from "../../api/notificationsApi.js";
import NotificationItem from "../../components/notifications/NotificationItem.jsx";
import Button from "../../components/Button.jsx";

function NotificationsPage() {
  const [notifications, setNotifications] = useState(null);

  useEffect(() => {
    getNotifications().then(setNotifications);
  }, []);

  async function handleMarkRead(notificationId) {
    const updated = await markAsRead(notificationId);
    setNotifications((prev) =>
      prev.map((notification) => (notification.id === notificationId ? updated : notification)),
    );
  }

  async function handleMarkAllRead() {
    const updated = await markAllAsRead();
    setNotifications(updated);
  }

  const hasUnread = notifications?.some((notification) => !notification.read);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">Notifications</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Reminders, results and receipts in one place.</p>
        </div>
        {hasUnread ? (
          <div className="w-36">
            <Button variant="secondary" onClick={handleMarkAllRead}>
              Mark all read
            </Button>
          </div>
        ) : null}
      </div>

      {!notifications ? (
        <p className="text-sm text-slate-400 dark:text-slate-500">Loading…</p>
      ) : notifications.length === 0 ? (
        <p className="text-sm text-slate-400 dark:text-slate-500">You're all caught up.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {notifications.map((notification) => (
            <NotificationItem key={notification.id} notification={notification} onMarkRead={handleMarkRead} />
          ))}
        </div>
      )}
    </div>
  );
}

export default NotificationsPage;

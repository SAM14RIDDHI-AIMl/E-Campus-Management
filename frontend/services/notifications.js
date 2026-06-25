import api from "./api";

export async function registerForPushNotifications() {
  if (!("Notification" in window)) return null;
  const permission = await Notification.requestPermission();
  if (permission !== "granted") return null;
  const token = `web-${crypto.randomUUID()}`;
  await api.post("/notifications/device-token/", { token });
  return token;
}

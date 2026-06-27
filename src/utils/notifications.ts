const MESSAGES = [
  "Hurry — let's discover some new words! 🔤",
  "Ready for today's Word Swipe challenge? ✨",
  "Your brain is calling. Time for a quick puzzle! 🧠",
  "New words are waiting to be found! 🎯",
  "Beat your high score — one swipe at a time! 🏆",
  "Sharpen your vocabulary with a quick round! ⚡",
];

let intervalId: number | null = null;

export async function requestNotificationPermission(): Promise<boolean> {
  if (typeof window === "undefined" || !("Notification" in window)) return false;
  if (Notification.permission === "granted") return true;
  if (Notification.permission === "denied") return false;
  const res = await Notification.requestPermission();
  return res === "granted";
}

function showRandomNotification() {
  if (!("Notification" in window) || Notification.permission !== "granted") return;
  const msg = MESSAGES[Math.floor(Math.random() * MESSAGES.length)];
  try {
    new Notification("Word Swipe", { body: msg, icon: "/placeholder.svg" });
  } catch {
    // ignore
  }
}

export function startNotificationSchedule(intervalMinutes = 60) {
  stopNotificationSchedule();
  if (typeof window === "undefined") return;
  intervalId = window.setInterval(showRandomNotification, intervalMinutes * 60 * 1000);
}

export function stopNotificationSchedule() {
  if (intervalId !== null) {
    clearInterval(intervalId);
    intervalId = null;
  }
}
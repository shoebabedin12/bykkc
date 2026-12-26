import classes from "../data/classes";

export const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// "18:00" -> "6:00 PM"
export const formatTime = (time) => {
  const [hour, minute] = time.split(":");
  return `${hour % 12 || 12}:${minute} ${hour < 12 ? "AM" : "PM"}`;
};

// the weekday (0-6) and "HH:MM" time in Bangladesh, which is always UTC+6
export const bangladeshNow = (now = new Date()) => {
  const local = new Date(now.getTime() + 6 * 60 * 60 * 1000);
  return { day: local.getUTCDay(), time: local.toISOString().slice(11, 16) };
};

export const classesOn = (day) =>
  classes.filter(({ days }) => days.includes(day)).sort((a, b) => a.start.localeCompare(b.start));

// The class that is running or comes next: { title, start, day, daysAway, running }
export const nextClass = (now) => {
  const { day: today, time } = bangladeshNow(now);
  for (let daysAway = 0; daysAway <= 7; daysAway += 1) {
    const day = (today + daysAway) % 7;
    const found = classesOn(day).find(({ end }) => daysAway > 0 || end > time);
    if (found) return { ...found, day, daysAway, running: daysAway === 0 && found.start <= time };
  }
  return null;
};

export const describeDay = ({ day, daysAway }) => {
  if (daysAway === 0) return "today";
  if (daysAway === 1) return "tomorrow";
  return dayNames[day];
};

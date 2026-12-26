// today in Bangladesh as YYYY-MM-DD (the en-CA locale uses that format)
export const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" });

// "2026-01-05" -> "5 Jan 2026"
export const formatDate = (value) =>
  value
    ? new Date(`${value}T00:00:00Z`).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      })
    : "–";

// "2026-01-05" -> "Monday 5 January"
export const formatDay = (value) =>
  new Date(`${value}T00:00:00Z`).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  });

// "2026-01" -> "January 2026"
export const formatMonth = (month) =>
  new Date(`${month}-01T00:00:00Z`).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

// addMonths("2026-01", -1) -> "2025-12"
export const addMonths = (month, count) => {
  const [year, number] = month.split("-").map(Number);
  return new Date(Date.UTC(year, number - 1 + count, 1)).toISOString().slice(0, 7);
};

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

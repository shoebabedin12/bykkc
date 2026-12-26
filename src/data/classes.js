// days: 0 = Sunday ... 6 = Saturday. Times are in Bangladesh time, 24-hour.
const classes = [
  {
    title: "Beginner's Class",
    days: [1, 3],
    start: "18:00",
    end: "19:00",
    description:
      "Suitable for beginners with no prior experience. Learn the basics of karate and foundational techniques.",
  },
  {
    title: "Intermediate Class",
    days: [2, 4],
    start: "19:00",
    end: "20:00",
    description:
      "For students who have completed the beginner's class or have previous karate experience. Build upon your skills and learn more advanced techniques.",
  },
  {
    title: "Advanced Class",
    days: [6],
    start: "10:00",
    end: "12:00",
    description:
      "An intensive class for experienced karate practitioners. Focus on refining techniques, sparring, and advanced kata.",
  },
];

export default classes;

import React from "react";

function Statistics() {
  // Later fetch this from backend
  const jobs = [
    { status: "ongoing" },
    { status: "ongoing" },
    { status: "rejected" },
    { status: "available" }
  ];

  const stats = {
    ongoing: jobs.filter((j) => j.status === "ongoing").length,
    rejected: jobs.filter((j) => j.status === "rejected").length,
    available: jobs.filter((j) => j.status === "available").length
  };

  return (
    <div>
      <h3>Job Statistics</h3>
      <p>Ongoing: {stats.ongoing}</p>
      <p>Rejected: {stats.rejected}</p>
      <p>Available: {stats.available}</p>
    </div>
  );
}

export default Statistics;

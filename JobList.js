import React, { useState, useEffect } from "react";
import "./design/JobList.css";

function JobList() {
  const [search, setSearch] = useState("");
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("jobs") || "null");
    if (Array.isArray(saved) && saved.length) {
      setJobs(saved);
    } else {
      // fallback default jobs (initial seed)
      const defaults = [
        { title: "Frontend Developer", status: "ongoing" },
        { title: "Backend Developer", status: "available" },
        { title: "Data Analyst", status: "rejected" }
      ];
      setJobs(defaults);
      localStorage.setItem("jobs", JSON.stringify(defaults));
    }
  }, []);

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="job-list-container">
      <h2>Job Listings</h2>
      <input
        className="search-box"
        type="text"
        placeholder="🔍 Search job..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="job-cards">
        {filteredJobs.length ? (
          filteredJobs.map((job, i) => (
            <div key={i} className={`job-card ${job.status}`}>
              <h3>{job.title}</h3>
              <span className={`status ${job.status}`}>{job.status}</span>
            </div>
          ))
        ) : (
          <p className="no-results">No jobs found 🚫</p>
        )}
      </div>
    </div>
  );
}

export default JobList;

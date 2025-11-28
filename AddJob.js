import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./design/AddJob.css";

function AddJob() {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("ongoing");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const newJob = { title: title.trim(), status };
    const saved = JSON.parse(localStorage.getItem("jobs") || "[]");
    saved.unshift(newJob); // add to top
    localStorage.setItem("jobs", JSON.stringify(saved));
    setTitle("");
    setStatus("ongoing");
    // go to job list (adjust path to how you set routing below)
    navigate("/dashboard/jobs");
  };

  return (
    <div className="add-job-container">
      <h2>Add New Job</h2>
      <form onSubmit={handleSubmit} className="add-job-form">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          placeholder="Enter Job Title"
        />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="ongoing">Ongoing</option>
          <option value="available">Available</option>
          <option value="rejected">Rejected</option>
        </select>
        <button type="submit">Add Job</button>
      </form>
    </div>
  );
}

export default AddJob;

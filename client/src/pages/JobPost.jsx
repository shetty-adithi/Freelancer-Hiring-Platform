import React, { useState } from "react";

const JobPost = () => {
  const [job, setJob] = useState({ title: "", description: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Job posted!");
  };

  return (
    <div className="page">
      <h2>Post a Job</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Job Title"
          value={job.title}
          onChange={(e) => setJob({ ...job, title: e.target.value })}
          required
        />
        <textarea
          placeholder="Job Description"
          value={job.description}
          onChange={(e) => setJob({ ...job, description: e.target.value })}
          rows="5"
          required
        />
        <button type="submit">Post Job</button>
      </form>
    </div>
  );
};

export default JobPost;
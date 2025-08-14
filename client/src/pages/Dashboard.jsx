import React from "react";

const Dashboard = () => {
  const mockJobs = [
    { title: "UI/UX Designer Needed", description: "Design a landing page for a SaaS product." },
    { title: "React Developer", description: "Build frontend features for a freelance platform." },
    { title: "Content Writer", description: "Write SEO-optimized blog posts." }
  ];

  return (
    <div className="page">
      <h2>Dashboard</h2>
      <div style={{ display: 'grid', gap: '1rem' }}>
        {mockJobs.map((job, index) => (
          <div key={index} style={{
            background: '#f1f5f9',
            padding: '1rem',
            borderRadius: '8px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
          }}>
            <h3 style={{ marginBottom: '0.5rem' }}>{job.title}</h3>
            <p style={{ margin: 0 }}>{job.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
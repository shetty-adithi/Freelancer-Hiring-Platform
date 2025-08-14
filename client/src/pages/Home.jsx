import React from "react";

const Home = () => {
  return (
    <div className="page">
      <h1>Welcome to FreelanceHub</h1>
      <p>
        Find the perfect freelance talent for your business. Post jobs, review profiles,
        and hire professionals with ease.
      </p>
      <button onClick={() => window.location.href = '/register'}>Get Started</button>
    </div>
  );
};

export default Home;

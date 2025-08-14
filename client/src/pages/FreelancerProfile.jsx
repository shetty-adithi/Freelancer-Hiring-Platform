import React from "react";
import { useParams } from "react-router-dom";

const FreelancerProfile = () => {
  const { id } = useParams();

  return (
    <div className="page">
      <h2>Freelancer Profile: {id}</h2>
      <p>This is a profile detail page for freelancer with ID: {id}</p>
    </div>
  );
};

export default FreelancerProfile;
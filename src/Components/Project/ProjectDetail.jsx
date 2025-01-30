// import React from "react";
import './ProjectDetail.css'
const ProjectDetail = ({ product, onBack }) => {
  return (
    <div>
      <button onClick={onBack} style={{ marginBottom: "1rem" }}>
        Back to Products
      </button>
      <h2>{product.name}</h2>
      <img
        src={product.image}
        alt={product.name}
        style={{ width: "300px", borderRadius: "8px" }}
      />
      <p>{product.description}</p>

      <a
          href="random link"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-visit"
        >
          Visit Website
        </a>
    </div>
  );
};

export default ProjectDetail;

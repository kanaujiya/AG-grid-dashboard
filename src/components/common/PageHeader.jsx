import React from "react";

const PageHeader = ({ title, subtitle }) => {
  return (
    <div className="mb-4">
      <h2 className="fw-bold text-dark mb-2" style={{ fontSize: "2rem" }}>
        {title}
      </h2>
      {subtitle && <p className="text-secondary m-0">{subtitle}</p>}
    </div>
  );
};

export default PageHeader;

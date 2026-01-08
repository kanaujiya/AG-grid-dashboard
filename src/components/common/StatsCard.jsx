import React from "react";
import { Card } from "react-bootstrap";

const StatsCard = ({ title, value, icon, color, change }) => {
  return (
    <Card
      className="border-0 rounded-3 shadow-sm h-100"
      style={{
        transition: "all 0.3s ease",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-5px)";
        e.currentTarget.style.boxShadow = "0 8px 16px rgba(0,0,0,0.12)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.08)";
      }}
    >
      <Card.Body className="d-flex align-items-center p-4">
        <div
          className="d-flex align-items-center justify-content-center rounded-3 me-3 flex-shrink-0"
          style={{
            width: "60px",
            height: "60px",
            background: color,
            fontSize: "1.75rem",
          }}
        >
          {icon}
        </div>
        <div className="flex-grow-1">
          <p className="text-secondary small fw-medium mb-2">{title}</p>
          <h3
            className="fw-bold text-dark mb-1"
            style={{ fontSize: "1.75rem" }}
          >
            {value}
          </h3>
          {change && (
            <span className="text-success small fw-semibold">{change}</span>
          )}
        </div>
      </Card.Body>
    </Card>
  );
};

export default StatsCard;

import { NavLink } from "react-router-dom";
import { menuItems } from "../config";
import { useState } from "react";
function Sidebar() {
  const [isActive, setIsActive] = useState("dashboard");

  return (
    <div
      className="position-fixed start-0 top-0 h-100 bg-primary shadow-sm"
      style={{
        width: "250px",
        background: "linear-gradient(180deg, #1e3c72 0%, #2a5298 100%)",
        zIndex: 1000,
      }}
    >
      {/* Header */}
      <div className="p-4 border-bottom border-white border-opacity-10 text-center">
        <h4 className="text-white fw-bold m-0" style={{ letterSpacing: "1px" }}>
          FactWise
        </h4>
      </div>

      {/* Navigation */}
      <div className="p-3">
        {menuItems.map((item) => {
          console.log(isActive, item.key);
          return (
            <NavLink
              key={item.key}
              to={item.path}
              className={`${
                isActive === item.key
                  ? "bg-white text-primary"
                  : "text-white text-opacity-75"
              } fw-medium d-flex align-items-center gap-3 rounded-2 mb-2 px-3 py-2 text-decoration-none`}
              onClick={() => setIsActive(item.key)}
            >
              <span className="fs-5">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </div>
  );
}

export default Sidebar;

import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

const DashboardLayout = () => {
  return (
    <div className="d-flex min-vh-100 w-100 bg-light">
      <Sidebar />
      <div
        className="flex-grow-1 d-flex flex-column"
        style={{ marginLeft: "250px" }}
      >
        <Header />
        <Outlet />
      </div>
    </div>
  );
};

export default DashboardLayout;

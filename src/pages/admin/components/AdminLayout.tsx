import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
import "./AdminLayout.css";

const AdminLayout: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    // Aquí implementarías la lógica de búsqueda global
    console.log("Buscando:", query);
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-main-content">
        <AdminHeader onSearch={handleSearch} />
        <div className="admin-content-area">
          <Outlet /> {/* Esto renderiza las páginas hijas */}
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;

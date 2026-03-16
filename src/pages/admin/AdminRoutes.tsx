import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import AdminSidebar from "./components/AdminSidebar";
import AdminHeader from "./components/AdminHeader";
import AdminDashboard from "./sections/Admindashbord";
import AdminProducts from "./sections/AdminProducts";
import AdminOrders from "./sections/AdminOrders";
import AdminCustomers from "./sections/AdminCustomers";
import AdminReviews from "./sections/AdminReviews";
import AdminMessages from "./sections/AdminMessages";
import AdminAnalytics from "./sections/AdminAnalytics";
import AdminReports from "./sections/AdminReports";
import AdminSecurity from "./sections/AdminSecurity";
import AdminSettings from "./sections/AdminSettings";
import "./AdminStyles.css";

export type AdminSection =
  | "dashboard"
  | "products"
  | "orders"
  | "customers"
  | "reviews"
  | "messages"
  | "analytics"
  | "reports"
  | "security"
  | "settings";

const SECTION_LABELS: Record<AdminSection, string> = {
  dashboard: "Dashboard",
  products: "Productos",
  orders: "Pedidos",
  customers: "Clientes",
  reviews: "Reseñas",
  messages: "Mensajes",
  analytics: "Analíticas",
  reports: "Reportes",
  security: "Seguridad",
  settings: "Configuración",
};

const AdminRoutes: React.FC = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [section, setSection] = useState<AdminSection>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 900);

  useEffect(() => {
    const onResize = () => {
      setIsMobile(window.innerWidth < 900);
      if (window.innerWidth >= 900) setSidebarOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  if (loading) {
    return (
      <div className="admin-loading">
        <div className="admin-loading-spinner" />
      </div>
    );
  }

  if (!user || user.role !== "admin") {
    navigate("/");
    return null;
  }

  const renderSection = () => {
    switch (section) {
      case "dashboard":
        return <AdminDashboard onNavigate={setSection} />;
      case "products":
        return <AdminProducts />;
      case "orders":
        return <AdminOrders />;
      case "customers":
        return <AdminCustomers />;
      case "reviews":
        return <AdminReviews />;
      case "messages":
        return <AdminMessages />;
      case "analytics":
        return <AdminAnalytics />;
      case "reports":
        return <AdminReports />;
      case "security":
        return <AdminSecurity />;
      case "settings":
        return <AdminSettings />;
      default:
        return <AdminDashboard onNavigate={setSection} />;
    }
  };

  return (
    <div className="admin-layout">
      {/* Mobile overlay */}
      {isMobile && sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <AdminSidebar
        active={section}
        onNavigate={(s) => {
          setSection(s);
          if (isMobile) setSidebarOpen(false);
        }}
        isMobile={isMobile}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="admin-main">
        <AdminHeader
          title={SECTION_LABELS[section]}
          onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
          isMobile={isMobile}
        />
        <div className="admin-content">{renderSection()}</div>
      </div>
    </div>
  );
};

export default AdminRoutes;

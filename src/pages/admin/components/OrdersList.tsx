import React, { useState } from "react";
import "./OrdersList.css";

// Iconos outline minimalistas
const Icons = {
  Eye: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  Edit: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M20 14.66V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5.34" />
      <polygon points="18 2 22 6 12 16 8 16 8 12 18 2" />
    </svg>
  ),
  Delete: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  ),
  Print: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
      <path d="M6 9V3h12v6" />
      <rect x="6" y="15" width="12" height="6" rx="2" />
    </svg>
  ),
  Filter: () => (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <polygon points="22 3 2 3 10 13 10 21 14 18 14 13 22 3" />
    </svg>
  ),
  Search: () => (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  ChevronLeft: () => (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <polyline points="15 18 9 12 15 6" />
    </svg>
  ),
  ChevronRight: () => (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <polyline points="9 18 15 12 9 6" />
    </svg>
  ),
};

interface Order {
  id: string;
  orderNumber: string;
  customer: string;
  date: string;
  items: number;
  total: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  paymentMethod: string;
  email: string;
}

interface OrdersListProps {
  filterStatus?: string;
  searchQuery?: string;
  onViewOrder?: (order: Order) => void;
  onEditOrder?: (order: Order) => void;
}

// Datos de ejemplo
const mockOrders: Order[] = [
  {
    id: "1",
    orderNumber: "FASH-2345",
    customer: "María González",
    email: "maria.g@email.com",
    date: "15/02/2026",
    items: 3,
    total: 189.99,
    status: "pending",
    paymentMethod: "Tarjeta",
  },
  {
    id: "2",
    orderNumber: "FASH-2346",
    customer: "Carlos Rodríguez",
    email: "carlos.r@email.com",
    date: "15/02/2026",
    items: 1,
    total: 79.5,
    status: "shipped",
    paymentMethod: "PayPal",
  },
  {
    id: "3",
    orderNumber: "FASH-2347",
    customer: "Ana Martínez",
    email: "ana.m@email.com",
    date: "14/02/2026",
    items: 2,
    total: 145.3,
    status: "delivered",
    paymentMethod: "Tarjeta",
  },
  {
    id: "4",
    orderNumber: "FASH-2348",
    customer: "Laura Sánchez",
    email: "laura.s@email.com",
    date: "14/02/2026",
    items: 4,
    total: 267.8,
    status: "processing",
    paymentMethod: "Transferencia",
  },
  {
    id: "5",
    orderNumber: "FASH-2349",
    customer: "Pedro López",
    email: "pedro.l@email.com",
    date: "13/02/2026",
    items: 2,
    total: 92.25,
    status: "pending",
    paymentMethod: "Tarjeta",
  },
  {
    id: "6",
    orderNumber: "FASH-2350",
    customer: "Sofia Ruiz",
    email: "sofia.r@email.com",
    date: "13/02/2026",
    items: 1,
    total: 129.99,
    status: "cancelled",
    paymentMethod: "PayPal",
  },
];

const OrdersList: React.FC<OrdersListProps> = ({
  filterStatus = "all",
  searchQuery = "",
  onViewOrder,
  onEditOrder,
}) => {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>(filterStatus);
  const [currentPage, setCurrentPage] = useState(1);
  const ordersPerPage = 5;

  const getStatusBadge = (status: Order["status"]) => {
    const statusConfig = {
      pending: { label: "Pendiente", class: "status-pending" },
      processing: { label: "Procesando", class: "status-processing" },
      shipped: { label: "Enviado", class: "status-shipped" },
      delivered: { label: "Entregado", class: "status-delivered" },
      cancelled: { label: "Cancelado", class: "status-cancelled" },
    };

    const config = statusConfig[status];
    return (
      <span className={`status-badge ${config.class}`}>{config.label}</span>
    );
  };

  const filteredOrders = mockOrders.filter((order) => {
    if (statusFilter !== "all" && order.status !== statusFilter) return false;
    if (
      searchQuery &&
      !order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !order.customer.toLowerCase().includes(searchQuery.toLowerCase())
    )
      return false;
    return true;
  });

  // Paginación
  const indexOfLastOrder = currentPage * ordersPerPage;
  const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
  const currentOrders = filteredOrders.slice(
    indexOfFirstOrder,
    indexOfLastOrder
  );
  const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);

  const handleViewOrder = (order: Order) => {
    setSelectedOrder(order);
    if (onViewOrder) onViewOrder(order);
  };

  const handleCloseModal = () => {
    setSelectedOrder(null);
  };

  return (
    <div className="orders-list-container">
      {/* Filtros rápidos */}
      <div className="orders-filters">
        <button
          className={`filter-chip ${statusFilter === "all" ? "active" : ""}`}
          onClick={() => setStatusFilter("all")}
        >
          Todos
        </button>
        <button
          className={`filter-chip ${
            statusFilter === "pending" ? "active" : ""
          }`}
          onClick={() => setStatusFilter("pending")}
        >
          Pendientes
        </button>
        <button
          className={`filter-chip ${
            statusFilter === "processing" ? "active" : ""
          }`}
          onClick={() => setStatusFilter("processing")}
        >
          Procesando
        </button>
        <button
          className={`filter-chip ${
            statusFilter === "shipped" ? "active" : ""
          }`}
          onClick={() => setStatusFilter("shipped")}
        >
          Enviados
        </button>
        <button
          className={`filter-chip ${
            statusFilter === "delivered" ? "active" : ""
          }`}
          onClick={() => setStatusFilter("delivered")}
        >
          Entregados
        </button>
        <button
          className={`filter-chip ${
            statusFilter === "cancelled" ? "active" : ""
          }`}
          onClick={() => setStatusFilter("cancelled")}
        >
          Cancelados
        </button>
      </div>

      {/* Tabla de pedidos */}
      <div className="orders-table-wrapper">
        <table className="orders-table">
          <thead>
            <tr>
              <th>Pedido</th>
              <th>Cliente</th>
              <th>Email</th>
              <th>Fecha</th>
              <th>Artículos</th>
              <th>Total</th>
              <th>Estado</th>
              <th>Pago</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {currentOrders.map((order) => (
              <tr key={order.id}>
                <td className="order-number">{order.orderNumber}</td>
                <td className="customer-name">{order.customer}</td>
                <td className="customer-email">{order.email}</td>
                <td className="order-date">{order.date}</td>
                <td className="order-items">{order.items}</td>
                <td className="order-total">${order.total.toFixed(2)}</td>
                <td>{getStatusBadge(order.status)}</td>
                <td className="payment-method">{order.paymentMethod}</td>
                <td className="actions-cell">
                  <button
                    className="action-btn view"
                    onClick={() => handleViewOrder(order)}
                    title="Ver detalles"
                  >
                    <Icons.Eye />
                  </button>
                  <button
                    className="action-btn edit"
                    onClick={() => onEditOrder && onEditOrder(order)}
                    title="Editar"
                  >
                    <Icons.Edit />
                  </button>
                  <button className="action-btn print" title="Imprimir factura">
                    <Icons.Print />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Paginación */}
      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="pagination-btn"
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            <Icons.ChevronLeft />
          </button>
          <span className="page-info">
            Página {currentPage} de {totalPages}
          </span>
          <button
            className="pagination-btn"
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
          >
            <Icons.ChevronRight />
          </button>
        </div>
      )}

      {/* Modal de detalles del pedido */}
      {selectedOrder && (
        <div className="order-modal-overlay" onClick={handleCloseModal}>
          <div className="order-modal" onClick={(e) => e.stopPropagation()}>
            <div className="order-modal-header">
              <h3>Detalles del pedido {selectedOrder.orderNumber}</h3>
              <button className="close-modal" onClick={handleCloseModal}>
                ×
              </button>
            </div>

            <div className="order-modal-body">
              <div className="order-info-grid">
                <div className="info-group">
                  <label>Cliente</label>
                  <p className="info-value">{selectedOrder.customer}</p>
                </div>
                <div className="info-group">
                  <label>Email</label>
                  <p className="info-value">{selectedOrder.email}</p>
                </div>
                <div className="info-group">
                  <label>Fecha</label>
                  <p className="info-value">{selectedOrder.date}</p>
                </div>
                <div className="info-group">
                  <label>Estado</label>
                  <p className="info-value">
                    {getStatusBadge(selectedOrder.status)}
                  </p>
                </div>
                <div className="info-group">
                  <label>Método de pago</label>
                  <p className="info-value">{selectedOrder.paymentMethod}</p>
                </div>
                <div className="info-group">
                  <label>Total</label>
                  <p className="info-value total">
                    ${selectedOrder.total.toFixed(2)}
                  </p>
                </div>
              </div>

              <div className="order-items-section">
                <h4>Artículos</h4>
                <table className="items-table">
                  <thead>
                    <tr>
                      <th>Producto</th>
                      <th>Cantidad</th>
                      <th>Precio</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Vestido floral negro</td>
                      <td>2</td>
                      <td>$89.99</td>
                      <td>$179.98</td>
                    </tr>
                    <tr>
                      <td>Zapatos tacón camel</td>
                      <td>1</td>
                      <td>$79.50</td>
                      <td>$79.50</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="order-address">
                <h4>Dirección de envío</h4>
                <p>Calle Principal 123, Madrid, 28001, España</p>
              </div>
            </div>

            <div className="order-modal-footer">
              <button className="btn-secondary" onClick={handleCloseModal}>
                Cerrar
              </button>
              <button className="btn-primary">Actualizar estado</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrdersList;

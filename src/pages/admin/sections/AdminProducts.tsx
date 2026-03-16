import React, { useState, useMemo } from "react";

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: "active" | "draft" | "out_of_stock";
  sales: number;
  sku: string;
}

const SAMPLE: Product[] = [
  {
    id: "1",
    name: "Blazer Oversize Negro",
    category: "Chaquetas",
    price: 119,
    stock: 24,
    status: "active",
    sales: 34,
    sku: "CHQ-001",
  },
  {
    id: "2",
    name: "Vestido Midi Floral",
    category: "Vestidos",
    price: 129,
    stock: 12,
    status: "active",
    sales: 28,
    sku: "VES-002",
  },
  {
    id: "3",
    name: "Jean Tiro Alto",
    category: "Pantalones",
    price: 80,
    stock: 8,
    status: "active",
    sales: 22,
    sku: "PAN-003",
  },
  {
    id: "4",
    name: "Camiseta Lino Beige",
    category: "Tops",
    price: 45,
    stock: 3,
    status: "active",
    sales: 19,
    sku: "TOP-004",
  },
  {
    id: "5",
    name: "Falda Plisada Midi",
    category: "Faldas",
    price: 65,
    stock: 0,
    status: "out_of_stock",
    sales: 15,
    sku: "FAL-005",
  },
  {
    id: "6",
    name: "Cardigan Oversize Gris",
    category: "Chaquetas",
    price: 89,
    stock: 18,
    status: "active",
    sales: 11,
    sku: "CHQ-006",
  },
  {
    id: "7",
    name: "Pantalón Palazzo Crema",
    category: "Pantalones",
    price: 72,
    stock: 7,
    status: "active",
    sales: 9,
    sku: "PAN-007",
  },
  {
    id: "8",
    name: "Top Satinado Verde",
    category: "Tops",
    price: 55,
    stock: 0,
    status: "draft",
    sales: 0,
    sku: "TOP-008",
  },
  {
    id: "9",
    name: "Vestido Lencero Champán",
    category: "Vestidos",
    price: 145,
    stock: 21,
    status: "active",
    sales: 6,
    sku: "VES-009",
  },
  {
    id: "10",
    name: "Bolso Estructurado Camel",
    category: "Accesorios",
    price: 98,
    stock: 9,
    status: "active",
    sales: 31,
    sku: "ACC-010",
  },
];

const CATS = [
  "Todas",
  "Chaquetas",
  "Vestidos",
  "Pantalones",
  "Tops",
  "Faldas",
  "Accesorios",
];

const S_LABEL: Record<Product["status"], string> = {
  active: "Activo",
  draft: "Borrador",
  out_of_stock: "Sin stock",
};
const S_CLASS: Record<Product["status"], string> = {
  active: "badge-success",
  draft: "badge-neutral",
  out_of_stock: "badge-error",
};

const I = {
  Plus: () => (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  ),
  Edit: () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  ),
  Trash: () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
      <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    </svg>
  ),
  Search: () => (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  X: () => (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  ),
};

const EMPTY_P: Omit<Product, "id"> = {
  name: "",
  category: "Tops",
  price: 0,
  stock: 0,
  status: "active",
  sales: 0,
  sku: "",
};

const AdminProducts: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(SAMPLE);
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("Todas");
  const [statusFilter, setStatusFilter] = useState<"all" | Product["status"]>(
    "all"
  );
  const [modal, setModal] = useState<null | "add" | Product>(null);
  const [form, setForm] = useState<Omit<Product, "id">>(EMPTY_P);
  const [toast, setToast] = useState<string | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<Product | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const filtered = useMemo(
    () =>
      products.filter(
        (p) =>
          (catFilter === "Todas" || p.category === catFilter) &&
          (statusFilter === "all" || p.status === statusFilter) &&
          (p.name.toLowerCase().includes(search.toLowerCase()) ||
            p.sku.toLowerCase().includes(search.toLowerCase()))
      ),
    [products, search, catFilter, statusFilter]
  );

  const openAdd = () => {
    setForm(EMPTY_P);
    setModal("add");
  };
  const openEdit = (p: Product) => {
    setForm({
      name: p.name,
      category: p.category,
      price: p.price,
      stock: p.stock,
      status: p.status,
      sales: p.sales,
      sku: p.sku,
    });
    setModal(p);
  };
  const closeModal = () => setModal(null);

  const save = () => {
    if (!form.name.trim()) return;
    if (modal === "add") {
      setProducts([{ id: Date.now().toString(36), ...form }, ...products]);
      showToast("Producto creado correctamente");
    } else if (typeof modal === "object") {
      setProducts(
        products.map((p) =>
          p.id === (modal as Product).id
            ? { ...(modal as Product), ...form }
            : p
        )
      );
      showToast("Producto actualizado correctamente");
    }
    closeModal();
  };

  const remove = (p: Product) => {
    setProducts(products.filter((x) => x.id !== p.id));
    setDeleteConfirm(null);
    showToast("Producto eliminado");
  };

  return (
    <div>
      {toast && <div className="admin-toast success">✓ {toast}</div>}

      <div className="admin-page-header">
        <div>
          <h1>Productos</h1>
          <p>
            {filtered.length} productos ·{" "}
            {products.filter((p) => p.stock < 5).length} con stock bajo
          </p>
        </div>
        <div className="admin-page-actions">
          <button className="btn btn-primary" onClick={openAdd}>
            <I.Plus /> Nuevo producto
          </button>
        </div>
      </div>

      <div className="admin-toolbar">
        <div className="admin-search">
          <span className="search-icon">
            <I.Search />
          </span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por nombre o SKU…"
          />
        </div>
        <select
          className="admin-select"
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
        >
          {CATS.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <select
          className="admin-select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as any)}
        >
          <option value="all">Todos los estados</option>
          <option value="active">Activo</option>
          <option value="draft">Borrador</option>
          <option value="out_of_stock">Sin stock</option>
        </select>
      </div>

      <div className="admin-card">
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Producto</th>
                <th>SKU</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Ventas</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    style={{
                      textAlign: "center",
                      padding: "3rem",
                      color: "var(--admin-muted)",
                    }}
                  >
                    Sin resultados
                  </td>
                </tr>
              ) : (
                filtered.map((p) => (
                  <tr key={p.id}>
                    <td style={{ fontWeight: 600, color: "var(--admin-text)" }}>
                      {p.name}
                    </td>
                    <td
                      style={{
                        fontFamily: "DM Mono, monospace",
                        fontSize: "0.78rem",
                      }}
                    >
                      {p.sku}
                    </td>
                    <td>{p.category}</td>
                    <td style={{ fontWeight: 600, color: "var(--admin-gold)" }}>
                      €{p.price}
                    </td>
                    <td>
                      <span
                        style={{
                          fontWeight: 600,
                          color:
                            p.stock === 0
                              ? "var(--admin-error)"
                              : p.stock < 5
                              ? "var(--admin-warning)"
                              : "var(--admin-text)",
                        }}
                      >
                        {p.stock}
                      </span>
                    </td>
                    <td>{p.sales}</td>
                    <td>
                      <span className={`badge ${S_CLASS[p.status]}`}>
                        {S_LABEL[p.status]}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: 4 }}>
                        <button
                          className="btn btn-ghost btn-icon btn-sm"
                          onClick={() => openEdit(p)}
                          title="Editar"
                        >
                          <I.Edit />
                        </button>
                        <button
                          className="btn btn-danger btn-icon btn-sm"
                          onClick={() => setDeleteConfirm(p)}
                          title="Eliminar"
                        >
                          <I.Trash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal add/edit */}
      {modal !== null && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <div className="modal-title">
                {modal === "add"
                  ? "Nuevo producto"
                  : `Editar: ${(modal as Product).name}`}
              </div>
              <button className="modal-close" onClick={closeModal}>
                <I.X />
              </button>
            </div>
            <div className="modal-body">
              <div className="form-row">
                <div className="form-group">
                  <label>Nombre</label>
                  <input
                    className="admin-input"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Nombre del producto"
                  />
                </div>
                <div className="form-group">
                  <label>SKU</label>
                  <input
                    className="admin-input"
                    value={form.sku}
                    onChange={(e) => setForm({ ...form, sku: e.target.value })}
                    placeholder="TOP-001"
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Categoría</label>
                  <select
                    className="admin-input"
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                  >
                    {CATS.filter((c) => c !== "Todas").map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Estado</label>
                  <select
                    className="admin-input"
                    value={form.status}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        status: e.target.value as Product["status"],
                      })
                    }
                  >
                    <option value="active">Activo</option>
                    <option value="draft">Borrador</option>
                    <option value="out_of_stock">Sin stock</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Precio (€)</label>
                  <input
                    className="admin-input"
                    type="number"
                    value={form.price}
                    onChange={(e) =>
                      setForm({ ...form, price: +e.target.value })
                    }
                    min={0}
                  />
                </div>
                <div className="form-group">
                  <label>Stock</label>
                  <input
                    className="admin-input"
                    type="number"
                    value={form.stock}
                    onChange={(e) =>
                      setForm({ ...form, stock: +e.target.value })
                    }
                    min={0}
                  />
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={closeModal}>
                Cancelar
              </button>
              <button className="btn btn-primary" onClick={save}>
                {modal === "add" ? "Crear producto" : "Guardar cambios"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete confirm */}
      {deleteConfirm && (
        <div className="modal-overlay">
          <div className="modal" style={{ maxWidth: 400 }}>
            <div className="modal-header">
              <div className="modal-title">Eliminar producto</div>
              <button
                className="modal-close"
                onClick={() => setDeleteConfirm(null)}
              >
                <I.X />
              </button>
            </div>
            <div className="modal-body">
              <p
                style={{
                  fontSize: "0.88rem",
                  color: "var(--admin-dim)",
                  lineHeight: 1.6,
                }}
              >
                ¿Seguro que quieres eliminar{" "}
                <strong style={{ color: "var(--admin-text)" }}>
                  {deleteConfirm.name}
                </strong>
                ? Esta acción no se puede deshacer.
              </p>
            </div>
            <div className="modal-footer">
              <button
                className="btn btn-ghost"
                onClick={() => setDeleteConfirm(null)}
              >
                Cancelar
              </button>
              <button
                className="btn btn-danger"
                onClick={() => remove(deleteConfirm)}
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;

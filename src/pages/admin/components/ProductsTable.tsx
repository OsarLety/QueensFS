import React, { useState, useMemo } from "react";
import "./ProductsTable.css";

// Iconos outline minimalistas
const Icons = {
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
  Copy: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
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

interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: "active" | "inactive";
  image?: string;
}

interface ProductsTableProps {
  searchQuery?: string;
  filters?: any;
  onEdit?: (product: Product) => void;
  onDelete?: (product: Product) => void;
  onView?: (product: Product) => void;
}

// Datos de ejemplo
const mockProducts: Product[] = [
  {
    id: "1",
    sku: "DR-001",
    name: "Vestido floral negro",
    category: "Vestidos",
    price: 89.99,
    stock: 45,
    status: "active",
    image:
      "https://images.unsplash.com/photo-1572804013427-4d7ca7268217?w=100&h=100&fit=crop",
  },
  {
    id: "2",
    sku: "SH-002",
    name: "Zapatos tacón camel",
    category: "Zapatos",
    price: 129.5,
    stock: 23,
    status: "active",
  },
  {
    id: "3",
    sku: "AC-003",
    name: "Bolso cuero marrón",
    category: "Accesorios",
    price: 145.0,
    stock: 8,
    status: "active",
  },
  {
    id: "4",
    sku: "DR-004",
    name: "Vestido cocktail rojo",
    category: "Vestidos",
    price: 119.99,
    stock: 12,
    status: "active",
  },
  {
    id: "5",
    sku: "AC-005",
    name: "Sombrero elegante",
    category: "Accesorios",
    price: 29.99,
    stock: 0,
    status: "inactive",
  },
];

const ProductsTable: React.FC<ProductsTableProps> = ({
  searchQuery = "",
  filters = {},
  onEdit,
  onDelete,
  onView,
}) => {
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [sortConfig, setSortConfig] = useState<{
    key: keyof Product;
    direction: "asc" | "desc";
  } | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 5;

  // Función auxiliar para verificar si un string contiene otro (sin includes)
  const containsString = (str: string, search: string): boolean => {
    return str.toLowerCase().indexOf(search.toLowerCase()) !== -1;
  };

  // Función auxiliar para verificar si un ID está en el array (sin includes)
  const isSelected = (id: string): boolean => {
    for (let i = 0; i < selectedProducts.length; i++) {
      if (selectedProducts[i] === id) return true;
    }
    return false;
  };

  // Filtrar productos
  const filteredProducts = mockProducts.filter((product) => {
    // Filtro de búsqueda
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const nameMatch = containsString(product.name, query);
      const skuMatch = containsString(product.sku, query);
      if (!nameMatch && !skuMatch) return false;
    }

    // Filtros (simplificado)
    if (filters.category && product.category !== filters.category) return false;
    if (filters.status && product.status !== filters.status) return false;

    return true;
  });

  // Ordenar productos
  const sortedProducts = useMemo(() => {
    if (!sortConfig) return filteredProducts;

    return [...filteredProducts].sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];

      // Manejar valores undefined
      if (aValue === undefined || bValue === undefined) return 0;

      if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });
  }, [filteredProducts, sortConfig]);

  // Paginación
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = sortedProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );
  const totalPages = Math.ceil(sortedProducts.length / productsPerPage);

  const handleSort = (key: keyof Product) => {
    setSortConfig({
      key,
      direction:
        sortConfig?.key === key && sortConfig.direction === "asc"
          ? "desc"
          : "asc",
    });
  };

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedProducts(currentProducts.map((p) => p.id));
    } else {
      setSelectedProducts([]);
    }
  };

  const handleSelectProduct = (id: string) => {
    // Verificar si ya está seleccionado sin usar includes
    let found = false;
    for (let i = 0; i < selectedProducts.length; i++) {
      if (selectedProducts[i] === id) {
        found = true;
        break;
      }
    }

    if (found) {
      // Quitar del array
      const newSelected = [];
      for (let i = 0; i < selectedProducts.length; i++) {
        if (selectedProducts[i] !== id) {
          newSelected.push(selectedProducts[i]);
        }
      }
      setSelectedProducts(newSelected);
    } else {
      // Añadir al array
      setSelectedProducts([...selectedProducts, id]);
    }
  };

  const getStockStatus = (stock: number) => {
    if (stock === 0) return { label: "Agotado", class: "stock-out" };
    if (stock < 10) return { label: "Stock bajo", class: "stock-low" };
    return { label: "En stock", class: "stock-good" };
  };

  const getSortIcon = (key: keyof Product) => {
    if (sortConfig?.key !== key) return "↕️";
    return sortConfig.direction === "asc" ? "↑" : "↓";
  };

  return (
    <div className="products-table-container">
      {selectedProducts.length > 0 && (
        <div className="bulk-actions-bar">
          <span className="selected-count">
            {selectedProducts.length} productos seleccionados
          </span>
          <div className="bulk-actions">
            <button className="bulk-btn">Actualizar stock</button>
            <button className="bulk-btn">Cambiar estado</button>
            <button className="bulk-btn delete">Eliminar</button>
          </div>
        </div>
      )}

      <div className="products-table-wrapper">
        <table className="products-table">
          <thead>
            <tr>
              <th className="checkbox-cell">
                <input
                  type="checkbox"
                  checked={
                    selectedProducts.length === currentProducts.length &&
                    currentProducts.length > 0
                  }
                  onChange={handleSelectAll}
                />
              </th>
              <th className="sortable" onClick={() => handleSort("name")}>
                Producto{" "}
                <span className="sort-icon">{getSortIcon("name")}</span>
              </th>
              <th className="sortable" onClick={() => handleSort("sku")}>
                SKU <span className="sort-icon">{getSortIcon("sku")}</span>
              </th>
              <th className="sortable" onClick={() => handleSort("category")}>
                Categoría{" "}
                <span className="sort-icon">{getSortIcon("category")}</span>
              </th>
              <th className="sortable" onClick={() => handleSort("price")}>
                Precio <span className="sort-icon">{getSortIcon("price")}</span>
              </th>
              <th className="sortable" onClick={() => handleSort("stock")}>
                Stock <span className="sort-icon">{getSortIcon("stock")}</span>
              </th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {currentProducts.map((product) => {
              const stockStatus = getStockStatus(product.stock);
              const selected = isSelected(product.id);
              return (
                <tr key={product.id} className={selected ? "selected" : ""}>
                  <td className="checkbox-cell">
                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={() => handleSelectProduct(product.id)}
                    />
                  </td>
                  <td>
                    <div className="product-cell">
                      {product.image ? (
                        <div className="product-thumb">
                          <img src={product.image} alt={product.name} />
                        </div>
                      ) : (
                        <div className="product-thumb-placeholder">
                          <span>{product.name.charAt(0)}</span>
                        </div>
                      )}
                      <span className="product-name">{product.name}</span>
                    </div>
                  </td>
                  <td>
                    <code className="sku-code">{product.sku}</code>
                  </td>
                  <td>{product.category}</td>
                  <td>${product.price.toFixed(2)}</td>
                  <td>
                    <span className={`stock-badge ${stockStatus.class}`}>
                      {stockStatus.label} ({product.stock})
                    </span>
                  </td>
                  <td>
                    <span className={`status-badge ${product.status}`}>
                      {product.status === "active" ? "Activo" : "Inactivo"}
                    </span>
                  </td>
                  <td>
                    <div className="actions-cell">
                      <button
                        className="action-btn view"
                        onClick={() => onView && onView(product)}
                        title="Ver detalles"
                      >
                        <Icons.Eye />
                      </button>
                      <button
                        className="action-btn edit"
                        onClick={() => onEdit && onEdit(product)}
                        title="Editar"
                      >
                        <Icons.Edit />
                      </button>
                      <button
                        className="action-btn delete"
                        onClick={() => onDelete && onDelete(product)}
                        title="Eliminar"
                      >
                        <Icons.Delete />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {sortedProducts.length === 0 && (
        <div className="table-empty">
          <p>No se encontraron productos</p>
        </div>
      )}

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
    </div>
  );
};

export default ProductsTable;

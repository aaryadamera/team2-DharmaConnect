
import { useState } from "react";
import {
  Search,
  Plus,
  Package,
  IndianRupee,
  Boxes,
  Edit2,
  Trash2,
  X
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

function ProductManagement({ user, onLogout, onNavigate }) {
  const initialProducts = [
    {
      id: 1,
      name: "Herbal Soap",
      category: "Personal Care",
      price: 120,
      stock: 150,
      demand: "High",
      status: "Active"
    },
    {
      id: 2,
      name: "Natural Hair Oil",
      category: "Hair Care",
      price: 180,
      stock: 100,
      demand: "High",
      status: "Active"
    },
    {
      id: 3,
      name: "Organic Face Pack",
      category: "Skin Care",
      price: 150,
      stock: 75,
      demand: "Medium",
      status: "Active"
    },
    {
      id: 4,
      name: "Herbal Shampoo",
      category: "Hair Care",
      price: 140,
      stock: 90,
      demand: "High",
      status: "Active"
    },
    {
      id: 5,
      name: "Natural Hand Wash",
      category: "Personal Care",
      price: 100,
      stock: 0,
      demand: "Low",
      status: "Inactive"
    }
  ];

  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    name: "",
    category: "Personal Care",
    price: "",
    stock: "",
    demand: "Medium",
    status: "Active"
  };

  const [formData, setFormData] = useState(emptyForm);

  const categories = [
    "All Categories",
    ...new Set(products.map((product) => product.category))
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      categoryFilter === "All Categories" ||
      product.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  const activeProducts = products.filter(
    (product) => product.status === "Active"
  ).length;

  const totalStock = products.reduce(
    (total, product) => total + Number(product.stock),
    0
  );

  function handleInputChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  }

  function openAddForm() {
    setEditingId(null);
    setFormData(emptyForm);
    setShowForm(true);
  }

  function openEditForm(product) {
    setEditingId(product.id);

    setFormData({
      name: product.name,
      category: product.category,
      price: String(product.price),
      stock: String(product.stock),
      demand: product.demand,
      status: product.status
    });

    setShowForm(true);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      formData.price === "" ||
      formData.stock === "" ||
      Number(formData.price) < 0 ||
      Number(formData.stock) < 0
    ) {
      alert("Please enter valid product details.");
      return;
    }

    const productDetails = {
      ...formData,
      name: formData.name.trim(),
      price: Number(formData.price),
      stock: Number(formData.stock)
    };

    if (editingId !== null) {
      setProducts(
        products.map((product) =>
          product.id === editingId
            ? { ...product, ...productDetails }
            : product
        )
      );
    } else {
      const newProduct = {
        id: Date.now(),
        ...productDetails
      };

      setProducts([...products, newProduct]);
    }

    setFormData(emptyForm);
    setEditingId(null);
    setShowForm(false);
  }

  function deleteProduct(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (confirmed) {
      setProducts(
        products.filter((product) => product.id !== id)
      );
    }
  }

  return (
    <div className="dashboard-layout">
      <Sidebar
        user={user}
        activePage="Product Management"
        onNavigate={onNavigate}
        onLogout={onLogout}
      />

      <main className="dashboard-main">
        <Topbar title="Product Management" user={user} />

        <div className="dashboard-content">

          {/* Page Heading */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 15,
              marginBottom: 24
            }}
          >
            <div>
              <h2 style={{ fontSize: 24, fontWeight: 800 }}>
                Product Management
              </h2>

              <p style={{ color: "var(--muted)", marginTop: 6 }}>
                Manage products, pricing, stock and demand.
              </p>
            </div>

            <button
              className="btn btn-primary"
              onClick={openAddForm}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8
              }}
            >
              <Plus size={18} />
              Add Product
            </button>
          </div>

          {/* Demo Notice */}
          <div
            style={{
              background: "#FFF8E8",
              border: "1px solid #F1DCA8",
              borderRadius: 12,
              padding: 14,
              marginBottom: 24,
              fontSize: 13,
              color: "#80601B"
            }}
          >
            Demo Mode: These are illustrative product records.
            Changes are stored temporarily in frontend state and are
            not saved to the backend or database yet.
          </div>

          {/* Summary Cards */}
          <div
            className="dashboard-grid"
            style={{ marginBottom: 24 }}
          >
            <div className="section-card">
              <Package size={22} color="#176B45" />
              <p style={{ color: "var(--muted)", marginTop: 12 }}>
                Total Products
              </p>
              <h2 style={{ fontSize: 26, marginTop: 5 }}>
                {products.length}
              </h2>
            </div>

            <div className="section-card">
              <Boxes size={22} color="#239B69" />
              <p style={{ color: "var(--muted)", marginTop: 12 }}>
                Active Products
              </p>
              <h2 style={{ fontSize: 26, marginTop: 5 }}>
                {activeProducts}
              </h2>
            </div>

            <div className="section-card">
              <Package size={22} color="#D69A25" />
              <p style={{ color: "var(--muted)", marginTop: 12 }}>
                Total Stock
              </p>
              <h2 style={{ fontSize: 26, marginTop: 5 }}>
                {totalStock}
              </h2>
            </div>

            <div className="section-card">
              <IndianRupee size={22} color="#176B45" />
              <p style={{ color: "var(--muted)", marginTop: 12 }}>
                Average Price
              </p>
              <h2 style={{ fontSize: 26, marginTop: 5 }}>
                ₹
                {products.length > 0
                  ? Math.round(
                      products.reduce(
                        (total, product) => total + product.price,
                        0
                      ) / products.length
                    )
                  : 0}
              </h2>
            </div>
          </div>

          {/* Product Table */}
          <div className="section-card">
            <h3 className="section-title">
              Product Catalogue
            </h3>

            <p className="section-description">
              Add, update, search and manage your product catalogue.
            </p>

            {/* Search and Filter */}
            <div
              style={{
                display: "flex",
                gap: 12,
                flexWrap: "wrap",
                marginTop: 22,
                marginBottom: 20
              }}
            >
              <div
                style={{
                  flex: "2 1 220px",
                  position: "relative"
                }}
              >
                <Search
                  size={18}
                  style={{
                    position: "absolute",
                    left: 12,
                    top: 13,
                    color: "var(--muted)"
                  }}
                />

                <input
                  className="form-input"
                  placeholder="Search products..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  style={{ paddingLeft: 40 }}
                />
              </div>

              <select
                className="form-input"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                style={{ flex: "1 1 180px" }}
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Table */}
            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  minWidth: 850
                }}
              >
                <thead>
                  <tr
                    style={{
                      background: "#F4F7F5",
                      textAlign: "left"
                    }}
                  >
                    {[
                      "Product",
                      "Category",
                      "Price",
                      "Stock",
                      "Demand",
                      "Status",
                      "Actions"
                    ].map((heading) => (
                      <th
                        key={heading}
                        style={{
                          padding: 14,
                          fontSize: 12,
                          color: "var(--muted)",
                          fontWeight: 700
                        }}
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {filteredProducts.map((product) => (
                    <tr
                      key={product.id}
                      style={{
                        borderBottom: "1px solid var(--border)"
                      }}
                    >
                      <td style={{ padding: 14 }}>
                        <div style={{ fontWeight: 700 }}>
                          {product.name}
                        </div>
                        <div
                          style={{
                            fontSize: 11,
                            color: "var(--muted)"
                          }}
                        >
                          Product ID: {product.id}
                        </div>
                      </td>

                      <td style={{ padding: 14, fontSize: 13 }}>
                        {product.category}
                      </td>

                      <td style={{ padding: 14, fontWeight: 700 }}>
                        ₹{product.price}
                      </td>

                      <td style={{ padding: 14, fontSize: 13 }}>
                        {product.stock} units
                      </td>

                      <td style={{ padding: 14 }}>
                        <span
                          className={`badge ${
                            product.demand === "High"
                              ? "badge-success"
                              : product.demand === "Medium"
                              ? "badge-warning"
                              : "badge-neutral"
                          }`}
                        >
                          {product.demand}
                        </span>
                      </td>

                      <td style={{ padding: 14 }}>
                        <span
                          className={`badge ${
                            product.status === "Active"
                              ? "badge-success"
                              : "badge-neutral"
                          }`}
                        >
                          {product.status}
                        </span>
                      </td>

                      <td style={{ padding: 14 }}>
                        <div style={{ display: "flex", gap: 8 }}>
                          <button
                            className="btn btn-secondary"
                            onClick={() => openEditForm(product)}
                            title="Edit product"
                            style={{ padding: "8px 10px" }}
                          >
                            <Edit2 size={15} />
                          </button>

                          <button
                            className="btn btn-outline"
                            onClick={() => deleteProduct(product.id)}
                            title="Delete product"
                            style={{
                              padding: "8px 10px",
                              color: "#C0392B"
                            }}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {filteredProducts.length === 0 && (
                    <tr>
                      <td
                        colSpan="7"
                        style={{
                          padding: 30,
                          textAlign: "center",
                          color: "var(--muted)"
                        }}
                      >
                        No products found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <p
              style={{
                marginTop: 16,
                fontSize: 12,
                color: "var(--muted)"
              }}
            >
              Showing {filteredProducts.length} of {products.length} products
            </p>
          </div>
        </div>
      </main>

      {/* Add / Edit Product Form */}
      {showForm && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.45)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: 16,
            zIndex: 1000
          }}
        >
          <div
            className="section-card"
            style={{
              width: "100%",
              maxWidth: 500,
              maxHeight: "90vh",
              overflowY: "auto"
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 20
              }}
            >
              <h3 className="section-title">
                {editingId !== null ? "Edit Product" : "Add New Product"}
              </h3>

              <button
                className="btn btn-secondary"
                onClick={() => setShowForm(false)}
                style={{ padding: 7 }}
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Product Name</label>
                <input
                  className="form-input"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter product name"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Category</label>
                <select
                  className="form-input"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                >
                  <option>Personal Care</option>
                  <option>Hair Care</option>
                  <option>Skin Care</option>
                  <option>Health and Wellness</option>
                  <option>Home Care</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Price (₹)</label>
                <input
                  className="form-input"
                  type="number"
                  name="price"
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={handleInputChange}
                  placeholder="Enter product price"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Available Stock</label>
                <input
                  className="form-input"
                  type="number"
                  name="stock"
                  min="0"
                  value={formData.stock}
                  onChange={handleInputChange}
                  placeholder="Enter stock quantity"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Demand Level</label>
                <select
                  className="form-input"
                  name="demand"
                  value={formData.demand}
                  onChange={handleInputChange}
                >
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Product Status</label>
                <select
                  className="form-input"
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: 10,
                  marginTop: 22
                }}
              >
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="btn btn-primary">
                  {editingId !== null ? "Save Changes" : "Add Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductManagement;

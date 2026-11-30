
import { useState } from "react";
import {
  IndianRupee,
  ShoppingCart,
  TrendingUp,
  Plus,
  ReceiptText
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

function SalesEarnings({ user, onLogout, onNavigate, sales, setSales }) {
  
  const [showForm, setShowForm] = useState(false);

  const [productName, setProductName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [earning, setEarning] = useState("");

  const totalSales = sales.reduce(
    (total, sale) => total + sale.quantity * sale.price,
    0
  );

  const totalEarnings = sales.reduce(
    (total, sale) => total + sale.quantity * sale.earning,
    0
  );

  const totalProducts = sales.reduce(
    (total, sale) => total + sale.quantity,
    0
  );

  function recordSale(event) {
    event.preventDefault();

    const sale = {
      id: Date.now(),
      productName,
      quantity: Number(quantity),
      price: Number(price),
      earning: Number(earning),
      date: new Date().toLocaleDateString("en-IN")
    };

    setSales([...sales, sale]);

    setProductName("");
    setQuantity("");
    setPrice("");
    setEarning("");
    setShowForm(false);
  }

  return (
    <div className="dashboard-layout">
      <Sidebar
        user={user}
        activePage="Sales & Earnings"
        setActivePage={onNavigate}
        onLogout={onLogout}
      />

      <main className="dashboard-main">
        <Topbar user={user} title="Sales & Earnings" />

        <div className="dashboard-content">
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 15
          }}>
            <div>
              <h1 className="page-heading">Sales & Earnings</h1>
              <p className="page-subtitle">
                Track your sales, products and income.
              </p>
            </div>

            <button
              className="btn btn-primary"
              onClick={() => setShowForm(!showForm)}
            >
              <Plus size={16} />
              Record Sale
            </button>
          </div>

          <div className="dashboard-grid" style={{ marginTop: 25 }}>
            <div className="card" style={{ padding: 20 }}>
              <IndianRupee color="#176B45" size={22} />
              <h2 style={{ fontSize: 25, marginTop: 12 }}>
                ₹{totalSales.toLocaleString("en-IN")}
              </h2>
              <p className="page-subtitle">Total sales value</p>
            </div>

            <div className="card" style={{ padding: 20 }}>
              <TrendingUp color="#239B69" size={22} />
              <h2 style={{ fontSize: 25, marginTop: 12 }}>
                ₹{totalEarnings.toLocaleString("en-IN")}
              </h2>
              <p className="page-subtitle">Your earnings</p>
            </div>

            <div className="card" style={{ padding: 20 }}>
              <ShoppingCart color="#C78B32" size={22} />
              <h2 style={{ fontSize: 25, marginTop: 12 }}>
                {totalProducts}
              </h2>
              <p className="page-subtitle">Products sold</p>
            </div>
          </div>

          {showForm && (
            <form
              onSubmit={recordSale}
              className="section-card"
              style={{ marginTop: 25 }}
            >
              <h2 className="section-title">Record a new sale</h2>

              <p className="section-description">
                Enter the details of the product purchased by your customer.
              </p>

              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
                gap: 15,
                marginTop: 20
              }}>
                <div className="form-group">
                  <label className="form-label">Product name</label>
                  <input
                    className="form-input"
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    placeholder="Product name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Quantity</label>
                  <input
                    className="form-input"
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Selling price per unit (₹)</label>
                  <input
                    className="form-input"
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Your earning per unit (₹)</label>
                  <input
                    className="form-input"
                    type="number"
                    min="0"
                    step="0.01"
                    value={earning}
                    onChange={(e) => setEarning(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div style={{
                display: "flex",
                gap: 10,
                marginTop: 15
              }}>
                <button className="btn btn-primary" type="submit">
                  Save Sale
                </button>

                <button
                  className="btn btn-outline"
                  type="button"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          <section className="section-card" style={{ marginTop: 25 }}>
            <h2 className="section-title">Sales History</h2>

            <p className="section-description">
              Your recorded customer transactions.
            </p>

            {sales.length === 0 ? (
              <div style={{
                textAlign: "center",
                padding: 40,
                color: "#77847C"
              }}>
                <ReceiptText size={35} style={{ margin: "0 auto 12px" }} />

                <h3 style={{ fontSize: 14 }}>
                  No sales recorded yet
                </h3>

                <p style={{ fontSize: 12, marginTop: 6 }}>
                  Your sales history will appear here after you record a sale.
                </p>
              </div>
            ) : (
              <div style={{ overflowX: "auto", marginTop: 15 }}>
                <table style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontSize: 12,
                  textAlign: "left"
                }}>
                  <thead>
                    <tr style={{ background: "#F4F7F5" }}>
                      <th style={{ padding: 12 }}>Date</th>
                      <th style={{ padding: 12 }}>Product</th>
                      <th style={{ padding: 12 }}>Quantity</th>
                      <th style={{ padding: 12 }}>Sales value</th>
                      <th style={{ padding: 12 }}>Your earnings</th>
                    </tr>
                  </thead>

                  <tbody>
                    {sales.map((sale) => (
                      <tr key={sale.id}>
                        <td style={{ padding: 12 }}>{sale.date}</td>
                        <td style={{ padding: 12 }}>{sale.productName}</td>
                        <td style={{ padding: 12 }}>{sale.quantity}</td>
                        <td style={{ padding: 12 }}>
                          ₹{(sale.quantity * sale.price).toFixed(2)}
                        </td>
                        <td style={{ padding: 12 }}>
                          ₹{(sale.quantity * sale.earning).toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <p style={{
            color: "#9AA59E",
            fontSize: 10,
            textAlign: "center",
            marginTop: 25
          }}>
            Demonstration transactions · Stored in temporary browser state only
          </p>
        </div>
      </main>
    </div>
  );
}

export default SalesEarnings;

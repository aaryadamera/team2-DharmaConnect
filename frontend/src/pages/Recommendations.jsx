
import { useState } from "react";
import { Search, SlidersHorizontal, Sparkles } from "lucide-react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import ProductCard from "../components/ProductCard";
import { demoProducts } from "../data/demoData";

function Recommendations({ user, onLogout, onNavigate }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(demoProducts.map((product) => product.category))
  ];

  const filteredProducts = demoProducts.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  function handlePitch(product) {
    onNavigate("AI Assistant", product);
  }

  return (
    <div className="dashboard-layout">
      <Sidebar
        user={user}
        activePage="Recommendations"
        setActivePage={onNavigate}
        onLogout={onLogout}
      />

      <main className="dashboard-main">
        <Topbar user={user} title="Product Recommendations" />

        <div className="dashboard-content">
          <h1 className="page-heading">Discover Products</h1>

          <p className="page-subtitle">
            Explore product suggestions for your local market.
          </p>

          <div style={{
            background: "#176B45",
            color: "white",
            borderRadius: 16,
            padding: 22,
            marginTop: 24,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 15
          }}>
            <div>
              <h2 style={{ fontSize: 19 }}>
                Find the right products for your customers
              </h2>
              <p style={{
                fontSize: 12,
                opacity: 0.85,
                marginTop: 8,
                lineHeight: 1.6
              }}>
                Recommendations are intended to help you explore
                products that may suit your region.
              </p>
            </div>

            <Sparkles size={32} />
          </div>

          <div style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            marginTop: 24,
            marginBottom: 20
          }}>
            <div style={{
              flex: 1,
              minWidth: 220,
              position: "relative"
            }}>
              <Search
                size={17}
                style={{
                  position: "absolute",
                  left: 13,
                  top: 13,
                  color: "#77847C"
                }}
              />

              <input
                className="form-input"
                style={{ paddingLeft: 40 }}
                placeholder="Search products..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            <div style={{
              display: "flex",
              alignItems: "center",
              gap: 8
            }}>
              <SlidersHorizontal size={17} color="#77847C" />

              <select
                className="form-input"
                style={{ width: "auto", minWidth: 150 }}
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 16
          }}>
            <h2 style={{ fontSize: 16, fontWeight: 800 }}>
              Suggested Products
            </h2>

            <span style={{ color: "#77847C", fontSize: 12 }}>
              {filteredProducts.length} products
            </span>
          </div>

          {filteredProducts.length > 0 ? (
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 18
            }}>
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onGeneratePitch={handlePitch}
                />
              ))}
            </div>
          ) : (
            <div className="section-card" style={{
              textAlign: "center",
              padding: 40
            }}>
              <h3>No products found</h3>
              <p className="page-subtitle">
                Try another search or category.
              </p>
            </div>
          )}

          <p style={{
            fontSize: 10,
            color: "#9AA59E",
            textAlign: "center",
            marginTop: 30
          }}>
            Demonstration product data · Regional recommendations
            will be connected to the backend.
          </p>
        </div>
      </main>
    </div>
  );
}

export default Recommendations;


import { useState } from "react";

// Login
import Login from "./pages/Login";

// DLE Pages
import DLEDashboard from "./pages/DLEDashboard";
import Recommendations from "./pages/Recommendations";
import Activities from "./pages/Activities";
import SalesEarnings from "./pages/SalesEarnings";
import Training from "./pages/Training";
import AIAssistant from "./pages/AIAssistant";

// Admin Pages
import AdminDashboard from "./pages/AdminDashboard";
import Entrepreneurs from "./pages/Entrepreneurs";
import ProductManagement from "./pages/ProductManagement";
import AdminAnalytics from "./pages/AdminAnalytics";

// Demo Data
import { demoActivities } from "./data/demoData";

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [activePage, setActivePage] = useState("Dashboard");
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Shared sales data
  const [sales, setSales] = useState([]);

  // Shared activities data
  const [activities, setActivities] = useState([]);

  // Login
  function handleLogin(user) {
    setCurrentUser(user);
    setActivePage("Dashboard");
    setSelectedProduct(null);
    setSales([]);

    setActivities(
      demoActivities.map((activity) => ({ ...activity }))
    );
  }

  // Logout
  function handleLogout() {
    setCurrentUser(null);
    setActivePage("Dashboard");
    setSelectedProduct(null);
    setSales([]);
    setActivities([]);
  }

  // Navigation
  function handleNavigate(page, product = null) {
    setActivePage(page);

    if (product) {
      setSelectedProduct(product);
    }
  }

  // Show Login page
  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  // Common DLE page props
  const pageProps = {
    user: currentUser,
    onLogout: handleLogout,
    onNavigate: handleNavigate
  };

  // DLE Pages
  if (currentUser.role === "DLE") {
    switch (activePage) {
      case "Dashboard":
        return <DLEDashboard {...pageProps} />;

      case "Recommendations":
        return <Recommendations {...pageProps} />;

      case "My Activities":
        return (
          <Activities
            {...pageProps}
            activities={activities}
            setActivities={setActivities}
          />
        );

      case "Sales & Earnings":
        return (
          <SalesEarnings
            {...pageProps}
            sales={sales}
            setSales={setSales}
          />
        );

      case "Training":
        return <Training {...pageProps} />;

      case "AI Assistant":
        return (
          <AIAssistant
            {...pageProps}
            selectedProduct={selectedProduct}
          />
        );

      default:
        return (
          <div style={{ padding: 40 }}>
            <h1>{activePage}</h1>
            <p>This page is coming in the next development step.</p>

            <button
              className="btn btn-primary"
              onClick={() => handleNavigate("Dashboard")}
            >
              Back to Dashboard
            </button>
          </div>
        );
    }
  }

  // Admin Pages
  if (currentUser.role === "ADMIN") {
    switch (activePage) {
      case "Dashboard":
        return <AdminDashboard {...pageProps} />;

      case "Entrepreneurs":
        return <Entrepreneurs {...pageProps} />;

      case "Product Management":
        return <ProductManagement {...pageProps} />;

      case "Analytics":
        return <AdminAnalytics {...pageProps} />;

      default:
        return (
          <div style={{ padding: 40 }}>
            <h1>{activePage}</h1>
            <p>This admin page is coming in the next development step.</p>

            <button
              className="btn btn-primary"
              onClick={() => handleNavigate("Dashboard")}
            >
              Back to Admin Dashboard
            </button>
          </div>
        );
    }
  }

  return <Login onLogin={handleLogin} />;
}

export default App;

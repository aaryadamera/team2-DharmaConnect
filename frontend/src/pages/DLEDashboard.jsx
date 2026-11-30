
import {
  IndianRupee,
  ShoppingBag,
  Package,
  ClipboardCheck,
  TrendingUp,
  Sparkles,
  ArrowRight,
  MapPin,
  CalendarDays
} from "lucide-react";

import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import StatCard from "../components/StatCard";
import ProductCard from "../components/ProductCard";
import ActivityCard from "../components/ActivityCard";

import {
  demoStats,
  demoProducts,
  demoActivities
} from "../data/demoData";

function DLEDashboard({ user, onLogout, onNavigate }) {
  const [activities, setActivities] = useState(demoActivities);

  function handleActivityAction(activity) {
    if (activity.title === "Record your first sale") {
      onNavigate("Sales & Earnings");
      return;
    }

    if (activity.title === "Complete product training") {
      onNavigate("Training");
      return;
    }

    if (activity.title === "Conduct a customer survey") {
      onNavigate("My Activities");
      return;
    }
  }

  function handleGeneratePitch(product) {
    onNavigate("AI Assistant", product);
  }

  return (
    <div className="dashboard-layout">
      <Sidebar
        user={user}
        activePage="Dashboard"
        setActivePage={onNavigate}
        onLogout={onLogout}
      />

      <main className="dashboard-main">
        <Topbar user={user} title="My Dashboard" />

        <div className="dashboard-content">
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 15,
            marginBottom: 24
          }}>
            <div>
              <h1 className="page-heading">
                Good morning, {user.name.split(" ")[0]}!
              </h1>
              <p className="page-subtitle">
                Here's an overview of your entrepreneurial journey.
              </p>
            </div>

            <div style={{
              display: "flex",
              alignItems: "center",
              gap: 7,
              background: "#FFFFFF",
              border: "1px solid #E7EDE9",
              padding: "9px 13px",
              borderRadius: 10,
              color: "#77847C",
              fontSize: 12
            }}>
              <CalendarDays size={15} />
              Last 30 days
            </div>
          </div>

          <div style={{
            background: "#176B45",
            color: "#FFFFFF",
            borderRadius: 16,
            padding: "22px 24px",
            marginBottom: 24,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 20,
            flexWrap: "wrap"
          }}>
            <div>
              <p style={{ fontSize: 12, opacity: 0.8 }}>
                YOUR BUSINESS LOCATION
              </p>

              <h2 style={{ fontSize: 21, marginTop: 8 }}>
                {user.village}, {user.district}
              </h2>

              <p style={{ fontSize: 12, opacity: 0.8, marginTop: 6 }}>
                {user.state} · {user.language} preferred
              </p>
            </div>

            <div style={{
              background: "rgba(255,255,255,0.14)",
              padding: 13,
              borderRadius: 12
            }}>
              <MapPin size={25} />
            </div>
          </div>

          <div className="dashboard-grid">
            <StatCard
              title="Total Sales"
              value={`₹${demoStats.sales}`}
              subtitle="No sales recorded yet"
              icon={IndianRupee}
              color="#176B45"
            />

            <StatCard
              title="Your Earnings"
              value={`₹${demoStats.earnings}`}
              subtitle="Your earned income"
              icon={TrendingUp}
              color="#239B69"
            />

            <StatCard
              title="Products Sold"
              value={demoStats.productsSold}
              subtitle="Total units sold"
              icon={ShoppingBag}
              color="#C78B32"
            />

            <StatCard
              title="Surveys Completed"
              value={demoStats.surveysCompleted}
              subtitle="Customer surveys"
              icon={ClipboardCheck}
              color="#6878C7"
            />
          </div>

          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 32,
            marginBottom: 16
          }}>
            <div>
              <h2 style={{ fontSize: 18, fontWeight: 800 }}>
                Recommended for Your Region
              </h2>
              <p className="page-subtitle">
                Product suggestions for your local market.
              </p>
            </div>

            <button
              className="btn btn-outline"
              onClick={() => onNavigate("Recommendations")}
              style={{ fontSize: 12 }}
            >
              View all <ArrowRight size={15} />
            </button>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
            gap: 16
          }}>
            {demoProducts.slice(0, 4).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onGeneratePitch={handleGeneratePitch}
              />
            ))}
          </div>

          <div className="content-grid" style={{ marginTop: 28 }}>
            <section className="section-card">
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
              }}>
                <div>
                  <h2 className="section-title">My Activities</h2>
                  <p className="section-description">
                    Your next steps to grow your business.
                  </p>
                </div>

                <ClipboardCheck color="#176B45" size={22} />
              </div>

              {activities.map((activity) => (
                <ActivityCard
                  key={activity.id}
                  activity={activity}
                  onAction={handleActivityAction}
                />
              ))}

              <button
                className="btn btn-outline"
                style={{ marginTop: 15, width: "100%" }}
                onClick={() => onNavigate("My Activities")}
              >
                View all activities
              </button>
            </section>

            <section className="section-card">
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: 9
              }}>
                <Sparkles color="#239B69" size={22} />
                <h2 className="section-title">Your AI Assistant</h2>
              </div>

              <p className="section-description">
                Get help with product information and customer conversations
                in your preferred language.
              </p>

              <div style={{
                background: "#E8F4ED",
                borderRadius: 12,
                padding: 18,
                marginTop: 20
              }}>
                <h3 style={{
                  color: "#176B45",
                  fontSize: 14,
                  fontWeight: 700
                }}>
                  Need help talking to customers?
                </h3>

                <p style={{
                  color: "#53665A",
                  fontSize: 12,
                  lineHeight: 1.6,
                  marginTop: 8
                }}>
                  Generate simple product explanations and sales pitches
                  in your preferred language.
                </p>

                <button
                  className="btn btn-primary"
                  style={{ marginTop: 15, fontSize: 12 }}
                  onClick={() => onNavigate("AI Assistant")}
                >
                  Open AI Assistant <ArrowRight size={15} />
                </button>
              </div>

              <div style={{
                marginTop: 18,
                padding: 13,
                border: "1px solid #E7EDE9",
                borderRadius: 10
              }}>
                <p style={{ fontSize: 12, fontWeight: 700 }}>
                  <Package size={14} style={{
                    display: "inline",
                    verticalAlign: "middle",
                    marginRight: 6
                  }} />
                  Business tip
                </p>

                <p style={{
                  fontSize: 11,
                  color: "#77847C",
                  lineHeight: 1.6,
                  marginTop: 6
                }}>
                  Understand what customers need before recommending
                  a product. Building trust is the first step to growing sales.
                </p>
              </div>
            </section>
          </div>

          <p style={{
            textAlign: "center",
            color: "#9AA59E",
            fontSize: 10,
            marginTop: 30
          }}>
            DharmaConnect AI · Demonstration data · Not connected to live records
          </p>
        </div>
      </main>
    </div>
  );
}

export default DLEDashboard;

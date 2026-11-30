
import {
  Users,
  IndianRupee,
  Package,
  ClipboardCheck,
  TrendingUp,
  MapPin,
  ArrowUpRight,
  Activity,
  GraduationCap
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

function AdminDashboard({ user, onLogout, onNavigate }) {
  // Illustrative demo statistics.
  const stats = [
    {
      title: "Total Entrepreneurs",
      value: "1,250",
      subtitle: "Registered DLEs",
      icon: Users,
      color: "#176B45"
    },
    {
      title: "Total Sales",
      value: "₹8.45L",
      subtitle: "Illustrative 30-day value",
      icon: IndianRupee,
      color: "#239B69"
    },
    {
      title: "Products Available",
      value: "48",
      subtitle: "Across product categories",
      icon: Package,
      color: "#6878C7"
    },
    {
      title: "Surveys Completed",
      value: "865",
      subtitle: "Illustrative 30-day total",
      icon: ClipboardCheck,
      color: "#C78B32"
    }
  ];

  const regions = [
    { name: "Rangareddy", entrepreneurs: 320, sales: "₹2.1L" },
    { name: "Hyderabad", entrepreneurs: 280, sales: "₹1.8L" },
    { name: "Medchal", entrepreneurs: 210, sales: "₹1.4L" },
    { name: "Nalgonda", entrepreneurs: 190, sales: "₹1.2L" },
    { name: "Warangal", entrepreneurs: 250, sales: "₹1.95L" }
  ];

  const activities = [
    {
      title: "New entrepreneur registered",
      description: "A new DLE account was added.",
      time: "Today"
    },
    {
      title: "Sales activity recorded",
      description: "A demo sales transaction was recorded.",
      time: "Today"
    },
    {
      title: "Training module completed",
      description: "An entrepreneur completed a training module.",
      time: "Yesterday"
    },
    {
      title: "Product catalogue updated",
      description: "Product information was updated.",
      time: "Yesterday"
    }
  ];

  return (
    <div className="dashboard-layout">
      <Sidebar
  user={user}
  activePage="Dashboard"
  onNavigate={onNavigate}
  onLogout={onLogout}
/>

      <main className="dashboard-main">
        <Topbar user={user} title="Admin Dashboard" />

        <div className="dashboard-content">

          {/* Heading */}
          <div>
            <h1 className="page-heading">
              Management Overview
            </h1>

            <p className="page-subtitle">
              Monitor entrepreneur activities, sales and regional performance.
            </p>
          </div>

          {/* Demo notice */}
          <div
            style={{
              marginTop: 20,
              padding: 13,
              background: "#FFF7E8",
              border: "1px solid #F2D9A9",
              borderRadius: 10,
              color: "#89621C",
              fontSize: 12
            }}
          >
            Demo mode: All displayed management figures are illustrative,
            not live business data.
          </div>

          {/* Statistics */}
          <div
            className="dashboard-grid"
            style={{ marginTop: 25 }}
          >
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  className="card"
                  key={stat.title}
                  style={{ padding: 20 }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center"
                    }}
                  >
                    <span
                      style={{
                        fontSize: 12,
                        color: "#77847C",
                        fontWeight: 600
                      }}
                    >
                      {stat.title}
                    </span>

                    <Icon color={stat.color} size={22} />
                  </div>

                  <h2
                    style={{
                      fontSize: 25,
                      fontWeight: 800,
                      marginTop: 15
                    }}
                  >
                    {stat.value}
                  </h2>

                  <p
                    style={{
                      color: "#77847C",
                      fontSize: 11,
                      marginTop: 6
                    }}
                  >
                    {stat.subtitle}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Regional overview */}
          <div
            className="content-grid"
            style={{ marginTop: 25 }}
          >
            <section className="section-card">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 10
                }}
              >
                <div>
                  <h2 className="section-title">
                    Regional Performance
                  </h2>

                  <p className="section-description">
                    Illustrative sales and entrepreneur distribution.
                  </p>
                </div>

                <MapPin color="#176B45" size={22} />
              </div>

              {regions.map((region) => (
                <div
                  key={region.name}
                  style={{
                    padding: "16px 0",
                    borderBottom: "1px solid #E7EDE9"
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 10
                    }}
                  >
                    <strong style={{ fontSize: 13 }}>
                      {region.name}
                    </strong>

                    <strong style={{ fontSize: 13, color: "#176B45" }}>
                      {region.sales}
                    </strong>
                  </div>

                  <p
                    style={{
                      fontSize: 11,
                      color: "#77847C",
                      marginTop: 5
                    }}
                  >
                    {region.entrepreneurs} entrepreneurs
                  </p>
                </div>
              ))}
            </section>

            {/* Quick actions */}
            <section className="section-card">
              <h2 className="section-title">Quick Management Actions</h2>

              <p className="section-description">
                Access important administration features.
              </p>

              {[
                {
                  title: "Manage Entrepreneurs",
                  description: "View DLE profiles and regional details.",
                  icon: Users,
                  page: "Entrepreneurs"
                },
                {
                  title: "Manage Products",
                  description: "Add and update product information.",
                  icon: Package,
                  page: "Product Management"
                },
                {
                  title: "View Analytics",
                  description: "Explore business and regional insights.",
                  icon: TrendingUp,
                  page: "Analytics"
                }
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    key={item.page}
                    onClick={() => onNavigate(item.page)}
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      padding: 14,
                      marginTop: 14,
                      background: "#F5F8F6",
                      border: "1px solid #E7EDE9",
                      borderRadius: 12,
                      cursor: "pointer",
                      textAlign: "left"
                    }}
                  >
                    <Icon color="#176B45" size={22} />

                    <div style={{ flex: 1 }}>
                      <strong style={{ fontSize: 12 }}>
                        {item.title}
                      </strong>

                      <p
                        style={{
                          fontSize: 11,
                          color: "#77847C",
                          marginTop: 5
                        }}
                      >
                        {item.description}
                      </p>
                    </div>

                    <ArrowUpRight size={17} color="#77847C" />
                  </button>
                );
              })}
            </section>
          </div>

          {/* Recent activity */}
          <section className="section-card" style={{ marginTop: 25 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 9
              }}
            >
              <Activity color="#176B45" size={20} />

              <h2 className="section-title">
                Recent Platform Activity
              </h2>
            </div>

            {activities.map((activity, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 15,
                  padding: "16px 0",
                  borderBottom: "1px solid #E7EDE9"
                }}
              >
                <div>
                  <strong style={{ fontSize: 13 }}>
                    {activity.title}
                  </strong>

                  <p
                    style={{
                      fontSize: 11,
                      color: "#77847C",
                      marginTop: 5
                    }}
                  >
                    {activity.description}
                  </p>
                </div>

                <span
                  style={{
                    fontSize: 11,
                    color: "#77847C",
                    whiteSpace: "nowrap"
                  }}
                >
                  {activity.time}
                </span>
              </div>
            ))}
          </section>

          {/* Training overview */}
          <section
            className="section-card"
            style={{ marginTop: 25 }}
          >
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <GraduationCap color="#176B45" size={25} />

              <div>
                <h2 className="section-title">
                  Entrepreneur Development
                </h2>

                <p className="section-description">
                  Training participation and learning progress can be monitored here.
                </p>
              </div>
            </div>

            <button
              className="btn btn-primary"
              style={{ marginTop: 18 }}
              onClick={() => onNavigate("Analytics")}
            >
              View Training Analytics
            </button>
          </section>

        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;

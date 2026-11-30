
import { useState } from "react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

import {
  IndianRupee,
  Users,
  Package,
  ClipboardCheck,
  TrendingUp,
  GraduationCap
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

function AdminAnalytics({ user, onLogout, onNavigate }) {
  const [period, setPeriod] = useState("6");

  // Illustrative monthly sales data.
  const monthlySales = [
    { month: "Jun", sales: 42000 },
    { month: "Jul", sales: 58000 },
    { month: "Aug", sales: 51000 },
    { month: "Sep", sales: 76000 },
    { month: "Oct", sales: 69000 },
    { month: "Nov", sales: 92000 }
  ];

  const visibleSales =
    period === "3"
      ? monthlySales.slice(-3)
      : monthlySales;

  const regionalData = [
    { district: "Rangareddy", sales: 210000 },
    { district: "Hyderabad", sales: 180000 },
    { district: "Warangal", sales: 195000 },
    { district: "Medchal", sales: 140000 },
    { district: "Nalgonda", sales: 120000 }
  ];

  const productData = [
    { name: "Personal Care", value: 35 },
    { name: "Health", value: 25 },
    { name: "Home Care", value: 22 },
    { name: "Food", value: 18 }
  ];

  const productColors = [
    "#176B45",
    "#239B69",
    "#75B798",
    "#B6D9C5"
  ];

  const trainingData = [
    { name: "Entrepreneurship", progress: 82 },
    { name: "Sales Techniques", progress: 68 },
    { name: "Digital Payments", progress: 75 },
    { name: "Product Knowledge", progress: 90 }
  ];

  const stats = [
    {
      title: "Total Sales",
      value: "₹8.45L",
      subtitle: "Illustrative sales value",
      icon: IndianRupee,
      color: "#176B45"
    },
    {
      title: "Active Entrepreneurs",
      value: "980",
      subtitle: "Illustrative active DLEs",
      icon: Users,
      color: "#6878C7"
    },
    {
      title: "Products Sold",
      value: "4,280",
      subtitle: "Illustrative units sold",
      icon: Package,
      color: "#C78B32"
    },
    {
      title: "Surveys Completed",
      value: "865",
      subtitle: "Illustrative survey total",
      icon: ClipboardCheck,
      color: "#239B69"
    }
  ];

  return (
    <div className="dashboard-layout">
      <Sidebar
        user={user}
        activePage="Analytics"
        onNavigate={onNavigate}
        onLogout={onLogout}
      />

      <main className="dashboard-main">
        <Topbar user={user} title="Admin Analytics" />

        <div className="dashboard-content">

          {/* Page heading */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 15
            }}
          >
            <div>
              <h1 className="page-heading">
                Business Analytics
              </h1>

              <p className="page-subtitle">
                Understand sales, regional performance and entrepreneur development.
              </p>
            </div>

            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="form-input"
              style={{ width: 160 }}
            >
              <option value="3">Last 3 months</option>
              <option value="6">Last 6 months</option>
            </select>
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
            Demo mode: All analytics and chart values are illustrative.
            Live reports will use verified backend data.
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

          {/* Monthly sales chart */}
          <section
            className="section-card"
            style={{ marginTop: 25 }}
          >
            <h2 className="section-title">
              Sales Overview
            </h2>

            <p className="section-description">
              Illustrative monthly sales trend
            </p>

            <div style={{ width: "100%", height: 300, marginTop: 20 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={visibleSales}>
                  <defs>
                    <linearGradient
                      id="salesGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="5%"
                        stopColor="#239B69"
                        stopOpacity={0.3}
                      />
                      <stop
                        offset="95%"
                        stopColor="#239B69"
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>

                  <CartesianGrid strokeDasharray="3 3" stroke="#E7EDE9" />

                  <XAxis dataKey="month" />

                  <YAxis
                    tickFormatter={(value) =>
                      `₹${value / 1000}k`
                    }
                  />

                  <Tooltip
                    formatter={(value) => [
                      `₹${value.toLocaleString("en-IN")}`,
                      "Sales"
                    ]}
                  />

                  <Area
                    type="monotone"
                    dataKey="sales"
                    stroke="#176B45"
                    strokeWidth={3}
                    fill="url(#salesGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* Regional and product charts */}
          <div
            className="content-grid"
            style={{ marginTop: 25 }}
          >
            <section className="section-card">
              <h2 className="section-title">
                Regional Sales Performance
              </h2>

              <p className="section-description">
                Compare illustrative sales across districts
              </p>

              <div style={{ width: "100%", height: 300, marginTop: 20 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={regionalData} layout="vertical">
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#E7EDE9"
                    />

                    <XAxis
                      type="number"
                      tickFormatter={(value) => `₹${value / 1000}k`}
                    />

                    <YAxis
                      type="category"
                      dataKey="district"
                      width={95}
                      tick={{ fontSize: 11 }}
                    />

                    <Tooltip
                      formatter={(value) => [
                        `₹${value.toLocaleString("en-IN")}`,
                        "Sales"
                      ]}
                    />

                    <Bar
                      dataKey="sales"
                      fill="#239B69"
                      radius={[0, 6, 6, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>

            <section className="section-card">
              <h2 className="section-title">
                Product Category Distribution
              </h2>

              <p className="section-description">
                Illustrative share of product sales
              </p>

              <div style={{ width: "100%", height: 300, marginTop: 20 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={productData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="45%"
                      outerRadius={95}
                      label
                    >
                      {productData.map((entry, index) => (
                        <Cell
                          key={entry.name}
                          fill={productColors[index]}
                        />
                      ))}
                    </Pie>

                    <Tooltip
                      formatter={(value) => `${value}%`}
                    />

                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </section>
          </div>

          {/* Training analytics */}
          <section
            className="section-card"
            style={{ marginTop: 25 }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10
              }}
            >
              <GraduationCap color="#176B45" size={24} />

              <div>
                <h2 className="section-title">
                  Training Progress
                </h2>

                <p className="section-description">
                  Illustrative course completion across entrepreneurs
                </p>
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
                gap: 22,
                marginTop: 25
              }}
            >
              {trainingData.map((course) => (
                <div key={course.name}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 8,
                      marginBottom: 10
                    }}
                  >
                    <strong style={{ fontSize: 12 }}>
                      {course.name}
                    </strong>

                    <span
                      style={{
                        fontSize: 12,
                        color: "#176B45",
                        fontWeight: 700
                      }}
                    >
                      {course.progress}%
                    </span>
                  </div>

                  <div
                    style={{
                      width: "100%",
                      height: 9,
                      background: "#EAF0EC",
                      borderRadius: 20,
                      overflow: "hidden"
                    }}
                  >
                    <div
                      style={{
                        width: `${course.progress}%`,
                        height: "100%",
                        background: "#239B69",
                        borderRadius: 20
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Footer note */}
          <p
            style={{
              textAlign: "center",
              color: "#89958E",
              fontSize: 11,
              marginTop: 25
            }}
          >
            DharmaConnect AI · Management Analytics Prototype
          </p>

        </div>
      </main>
    </div>
  );
}

export default AdminAnalytics;

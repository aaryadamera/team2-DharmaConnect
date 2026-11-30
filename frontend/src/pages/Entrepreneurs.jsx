
import { useState } from "react";
import {
  Search,
  Users,
  MapPin,
  IndianRupee,
  Filter
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

function Entrepreneurs({ user, onLogout, onNavigate }) {
  const [search, setSearch] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("All Regions");
  const [selectedStatus, setSelectedStatus] = useState("All Status");

  // Illustrative demo data
  const [entrepreneurs] = useState([
    {
      id: "DLE001",
      name: "Ananya Sharma",
      village: "Shamshabad",
      district: "Rangareddy",
      state: "Telangana",
      language: "Telugu",
      status: "Active",
      sales: 12500
    },
    {
      id: "DLE002",
      name: "Lakshmi Devi",
      village: "Medchal",
      district: "Medchal",
      state: "Telangana",
      language: "Telugu",
      status: "Active",
      sales: 9800
    },
    {
      id: "DLE003",
      name: "Priya Kumari",
      village: "Nalgonda",
      district: "Nalgonda",
      state: "Telangana",
      language: "Telugu",
      status: "Inactive",
      sales: 4200
    },
    {
      id: "DLE004",
      name: "Sravani Reddy",
      village: "Warangal",
      district: "Warangal",
      state: "Telangana",
      language: "Telugu",
      status: "Active",
      sales: 15300
    },
    {
      id: "DLE005",
      name: "Meena Kumari",
      village: "Kukatpally",
      district: "Hyderabad",
      state: "Telangana",
      language: "Telugu",
      status: "Pending",
      sales: 0
    },
    {
      id: "DLE006",
      name: "Kavitha Rao",
      village: "Ibrahimpatnam",
      district: "Rangareddy",
      state: "Telangana",
      language: "Telugu",
      status: "Active",
      sales: 7600
    }
  ]);

  const regions = [
    "All Regions",
    ...new Set(entrepreneurs.map((person) => person.district))
  ];

  const filteredEntrepreneurs = entrepreneurs.filter((person) => {
    const matchesSearch =
      person.name.toLowerCase().includes(search.toLowerCase()) ||
      person.id.toLowerCase().includes(search.toLowerCase()) ||
      person.village.toLowerCase().includes(search.toLowerCase());

    const matchesRegion =
      selectedRegion === "All Regions" ||
      person.district === selectedRegion;

    const matchesStatus =
      selectedStatus === "All Status" ||
      person.status === selectedStatus;

    return matchesSearch && matchesRegion && matchesStatus;
  });

  const activeCount = entrepreneurs.filter(
    (person) => person.status === "Active"
  ).length;

  const pendingCount = entrepreneurs.filter(
    (person) => person.status === "Pending"
  ).length;

  const totalSales = entrepreneurs.reduce(
    (total, person) => total + person.sales,
    0
  );

  return (
    <div className="dashboard-layout">
      <Sidebar
  user={user}
  activePage="Entrepreneurs"
  onNavigate={onNavigate}
  onLogout={onLogout}
/>

      <main className="dashboard-main">
        <Topbar
          title="Entrepreneur Management"
          user={user}
        />

        <div className="dashboard-content">

          <div style={{ marginBottom: 24 }}>
            <h2 style={{ fontSize: 24, fontWeight: 800 }}>
              Entrepreneurs
            </h2>
            <p style={{ color: "var(--muted)", marginTop: 6 }}>
              View and monitor registered Dharmalife Entrepreneurs.
            </p>
          </div>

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
            Demo Mode: All entrepreneur records and sales figures on this
            page are illustrative sample data, not actual user records.
          </div>

          {/* Summary Cards */}
          <div className="dashboard-grid" style={{ marginBottom: 24 }}>

            <div className="section-card">
              <Users size={22} color="#176B45" />
              <p style={{ color: "var(--muted)", marginTop: 12 }}>
                Total Entrepreneurs
              </p>
              <h2 style={{ fontSize: 26, marginTop: 5 }}>
                {entrepreneurs.length}
              </h2>
            </div>

            <div className="section-card">
              <Users size={22} color="#239B69" />
              <p style={{ color: "var(--muted)", marginTop: 12 }}>
                Active Entrepreneurs
              </p>
              <h2 style={{ fontSize: 26, marginTop: 5 }}>
                {activeCount}
              </h2>
            </div>

            <div className="section-card">
              <Filter size={22} color="#D69A25" />
              <p style={{ color: "var(--muted)", marginTop: 12 }}>
                Pending Approval
              </p>
              <h2 style={{ fontSize: 26, marginTop: 5 }}>
                {pendingCount}
              </h2>
            </div>

            <div className="section-card">
              <IndianRupee size={22} color="#176B45" />
              <p style={{ color: "var(--muted)", marginTop: 12 }}>
                Sample Sales
              </p>
              <h2 style={{ fontSize: 26, marginTop: 5 }}>
                ₹{totalSales.toLocaleString("en-IN")}
              </h2>
            </div>

          </div>

          {/* Search and Filters */}
          <div className="section-card">

            <h3 className="section-title">
              Registered Entrepreneurs
            </h3>

            <p className="section-description">
              Search by name, DLE ID or village and filter by region or status.
            </p>

            <div
              style={{
                display: "flex",
                gap: 12,
                flexWrap: "wrap",
                marginTop: 22,
                marginBottom: 20
              }}
            >
              <div style={{ flex: "2 1 220px", position: "relative" }}>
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
                  placeholder="Search name, ID or village..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  style={{ paddingLeft: 40 }}
                />
              </div>

              <select
                className="form-input"
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                style={{ flex: "1 1 160px" }}
              >
                {regions.map((region) => (
                  <option key={region} value={region}>
                    {region}
                  </option>
                ))}
              </select>

              <select
                className="form-input"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                style={{ flex: "1 1 150px" }}
              >
                <option>All Status</option>
                <option>Active</option>
                <option>Inactive</option>
                <option>Pending</option>
              </select>
            </div>

            {/* Entrepreneurs Table */}
            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  minWidth: 850
                }}
              >
                <thead>
                  <tr style={{ background: "#F4F7F5", textAlign: "left" }}>
                    {[
                      "Entrepreneur",
                      "DLE ID",
                      "Location",
                      "Language",
                      "Sales",
                      "Status"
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
                  {filteredEntrepreneurs.map((person) => (
                    <tr
                      key={person.id}
                      style={{ borderBottom: "1px solid var(--border)" }}
                    >
                      <td style={{ padding: 14 }}>
                        <div style={{ fontWeight: 700 }}>
                          {person.name}
                        </div>
                        <div style={{ fontSize: 12, color: "var(--muted)" }}>
                          {person.village}
                        </div>
                      </td>

                      <td style={{ padding: 14, fontSize: 13 }}>
                        {person.id}
                      </td>

                      <td style={{ padding: 14, fontSize: 13 }}>
                        <div style={{ display: "flex", gap: 6 }}>
                          <MapPin size={15} />
                          {person.district}, {person.state}
                        </div>
                      </td>

                      <td style={{ padding: 14, fontSize: 13 }}>
                        {person.language}
                      </td>

                      <td style={{ padding: 14, fontWeight: 700 }}>
                        ₹{person.sales.toLocaleString("en-IN")}
                      </td>

                      <td style={{ padding: 14 }}>
                        <span
                          className={`badge ${
                            person.status === "Active"
                              ? "badge-success"
                              : person.status === "Pending"
                              ? "badge-warning"
                              : "badge-neutral"
                          }`}
                        >
                          {person.status}
                        </span>
                      </td>
                    </tr>
                  ))}

                  {filteredEntrepreneurs.length === 0 && (
                    <tr>
                      <td
                        colSpan="6"
                        style={{
                          padding: 30,
                          textAlign: "center",
                          color: "var(--muted)"
                        }}
                      >
                        No entrepreneurs found. Try another search or filter.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <p style={{ marginTop: 16, fontSize: 12, color: "var(--muted)" }}>
              Showing {filteredEntrepreneurs.length} of {entrepreneurs.length} sample records
            </p>

          </div>
        </div>
      </main>
    </div>
  );
}

export default Entrepreneurs;

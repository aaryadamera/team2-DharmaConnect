
import {
  LayoutDashboard,
  ShoppingBag,
  ClipboardList,
  Wallet,
  GraduationCap,
  MessageCircle,
  LogOut,
  Leaf,
  Users,
  Package,
  BarChart3
} from "lucide-react";

function Sidebar({
  user,
  activePage,
  onNavigate,
  setActivePage,
  onLogout
}) {
  const navigate = onNavigate || setActivePage;

  const dleMenu = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Recommendations", icon: ShoppingBag },
    { name: "My Activities", icon: ClipboardList },
    { name: "Sales & Earnings", icon: Wallet },
    { name: "Training", icon: GraduationCap },
    { name: "AI Assistant", icon: MessageCircle }
  ];

  const adminMenu = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Entrepreneurs", icon: Users },
    { name: "Product Management", icon: Package },
    { name: "Analytics", icon: BarChart3 }
  ];

  const menuItems =
    user?.role === "ADMIN" ? adminMenu : dleMenu;

  return (
    <aside
      style={{
        width: 250,
        height: "100vh",
        position: "fixed",
        top: 0,
        left: 0,
        background: "#FFFFFF",
        borderRight: "1px solid #E7EDE9",
        display: "flex",
        flexDirection: "column",
        padding: 20,
        zIndex: 100
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          marginBottom: 35
        }}
      >
        <Leaf size={28} color="#176B45" />

        <div>
          <h2 style={{ fontSize: 18, color: "#176B45" }}>
            DharmaConnect
          </h2>
          <p style={{ fontSize: 10, color: "#77847C" }}>
            AI Entrepreneur Platform
          </p>
        </div>
      </div>

      <p
        style={{
          fontSize: 10,
          fontWeight: 700,
          color: "#9AA59E",
          marginBottom: 12
        }}
      >
        MAIN MENU
      </p>

      <nav style={{ flex: 1 }}>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.name;

          return (
            <button
              key={item.name}
              type="button"
              onClick={() => navigate?.(item.name)}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "12px 14px",
                marginBottom: 7,
                border: "none",
                borderRadius: 10,
                background: isActive ? "#EAF4EE" : "transparent",
                color: isActive ? "#176B45" : "#66736B",
                fontWeight: isActive ? 700 : 500,
                fontSize: 13,
                cursor: "pointer",
                textAlign: "left"
              }}
            >
              <Icon size={19} />
              {item.name}
            </button>
          );
        })}
      </nav>

      <div
        style={{
          borderTop: "1px solid #E7EDE9",
          paddingTop: 15
        }}
      >
        <p style={{ fontSize: 12, fontWeight: 700 }}>
          {user?.name || "User"}
        </p>

        <p
          style={{
            fontSize: 11,
            color: "#77847C",
            marginTop: 4,
            marginBottom: 14
          }}
        >
          {user?.role === "ADMIN"
            ? "Administrator"
            : "Dharmalife Entrepreneur"}
        </p>

        <button
          type="button"
          onClick={onLogout}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 9,
            border: "none",
            background: "transparent",
            color: "#C04B4B",
            cursor: "pointer",
            fontSize: 13
          }}
        >
          <LogOut size={17} />
          Logout
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;

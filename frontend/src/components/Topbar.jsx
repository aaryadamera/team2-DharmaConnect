
import { Bell, MapPin, Languages } from "lucide-react";

function Topbar({ user, title }) {
  return (
    <header style={{
      height: 76,
      background: "#FFFFFF",
      borderBottom: "1px solid #E7EDE9",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 32px",
      position: "sticky",
      top: 0,
      zIndex: 5
    }}>
      <div>
        <h2 style={{ fontSize: 18, fontWeight: 800 }}>
          {title}
        </h2>
        <p style={{ fontSize: 11, color: "#77847C", marginTop: 4 }}>
          Welcome back, {user.name}
        </p>
      </div>

      <div style={{
        display: "flex",
        alignItems: "center",
        gap: 20
      }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          color: "#77847C",
          fontSize: 12
        }}>
          <MapPin size={15} />
          {user.village || user.state}
        </div>

        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          color: "#77847C",
          fontSize: 12
        }}>
          <Languages size={15} />
          {user.language}
        </div>

        <div style={{
          width: 36,
          height: 36,
          borderRadius: "50%",
          background: "#E8F4ED",
          color: "#176B45",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 800,
          fontSize: 13
        }}>
          {user.name.charAt(0)}
        </div>
      </div>
    </header>
  );
}

export default Topbar;

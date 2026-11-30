
function StatCard({ title, value, subtitle, icon: Icon, color }) {
  return (
    <div className="card" style={{
      padding: 20,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      gap: 12
    }}>
      <div>
        <p style={{
          fontSize: 12,
          color: "#77847C",
          fontWeight: 600
        }}>
          {title}
        </p>

        <h2 style={{
          fontSize: 27,
          fontWeight: 800,
          marginTop: 12,
          letterSpacing: -1
        }}>
          {value}
        </h2>

        <p style={{
          fontSize: 11,
          color: "#77847C",
          marginTop: 8
        }}>
          {subtitle}
        </p>
      </div>

      <div style={{
        width: 42,
        height: 42,
        borderRadius: 12,
        background: color + "18",
        color: color,
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}>
        <Icon size={21} />
      </div>
    </div>
  );
}

export default StatCard;

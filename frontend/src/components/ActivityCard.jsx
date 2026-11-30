
import { CheckCircle2, Clock3, ArrowRight } from "lucide-react";

function ActivityCard({ activity, onAction }) {
  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      gap: 12,
      padding: "14px 0",
      borderBottom: "1px solid #E7EDE9"
    }}>
      <div style={{
        width: 36,
        height: 36,
        borderRadius: 10,
        background: "#E8F4ED",
        color: "#176B45",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}>
        {activity.status === "Completed"
          ? <CheckCircle2 size={18} />
          : <Clock3 size={18} />
        }
      </div>

      <div style={{ flex: 1 }}>
        <h4 style={{ fontSize: 13, fontWeight: 700 }}>
          {activity.title}
        </h4>
        <p style={{
          fontSize: 11,
          color: "#77847C",
          marginTop: 4
        }}>
          {activity.description}
        </p>
      </div>

      <button
        onClick={() => onAction(activity)}
        style={{
          border: "none",
          background: "transparent",
          color: "#176B45"
        }}
      >
        <ArrowRight size={18} />
      </button>
    </div>
  );
}

export default ActivityCard;


import { Sparkles, ArrowUpRight } from "lucide-react";

function ProductCard({ product, onGeneratePitch }) {
  return (
    <div className="card" style={{
      overflow: "hidden",
      padding: 0
    }}>
      <img
        src={product.image}
        alt={product.name}
        style={{
          width: "100%",
          height: 150,
          objectFit: "cover"
        }}
      />

      <div style={{ padding: 16 }}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 8
        }}>
          <span className="badge badge-success">
            {product.demand} demand
          </span>
          <span style={{ fontSize: 11, color: "#77847C" }}>
            {product.category}
          </span>
        </div>

        <h3 style={{
          fontSize: 15,
          fontWeight: 700,
          marginTop: 12
        }}>
          {product.name}
        </h3>

        <p style={{
          fontSize: 12,
          color: "#77847C",
          marginTop: 7,
          lineHeight: 1.5
        }}>
          {product.reason}
        </p>

        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: 16
        }}>
          <strong style={{ fontSize: 17 }}>
            ₹{product.price}
          </strong>

          <button
            className="btn btn-primary"
            style={{ padding: "8px 11px", fontSize: 11 }}
            onClick={() => onGeneratePitch(product)}
          >
            <Sparkles size={13} />
            AI Pitch
            <ArrowUpRight size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;

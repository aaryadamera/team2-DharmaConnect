
import { useState } from "react";

import {
  Sparkles,
  Send,
  Bot,
  User,
  Languages,
  MessageCircle,
  Copy,
  RefreshCw
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { demoProducts } from "../data/demoData";

function AIAssistant({ user, onLogout, onNavigate, selectedProduct }) {
  const [productId, setProductId] = useState(
    selectedProduct?.id || demoProducts[0]?.id || ""
  );

  const [language, setLanguage] = useState(user.language || "Telugu");
  const [pitchType, setPitchType] = useState("Friendly");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const selectedItem = demoProducts.find(
    (product) => String(product.id) === String(productId)
  );

  function generatePitch() {
    if (!selectedItem || loading) return;

    setLoading(true);

    const productName = selectedItem.name;

    const pitchTemplates = {
      English: {
        Friendly: `Hello! Would you like to know more about ${productName}? I can explain the product details and help you decide whether it suits your needs.`,
        Professional: `Good day! I would like to introduce ${productName}. I can share its available product information and answer your questions before you make a decision.`,
        Simple: `Hello! This is ${productName}. Would you like me to tell you more about it?`
      },

      Telugu: {
        Friendly: `నమస్కారం! ${productName} గురించి తెలుసుకోవాలనుకుంటున్నారా? ఈ ఉత్పత్తి వివరాలను మీకు వివరించగలను.`,
        Professional: `నమస్కారం! ${productName} గురించి మీకు వివరించాలనుకుంటున్నాను. మీకు ఏవైనా సందేహాలు ఉంటే అడగండి.`,
        Simple: `నమస్కారం! ఇది ${productName}. దీని గురించి మరింత తెలుసుకోవాలనుకుంటున్నారా?`
      },

      Hindi: {
        Friendly: `नमस्ते! क्या आप ${productName} के बारे में जानना चाहेंगे? मैं आपको इसकी जानकारी दे सकती हूँ।`,
        Professional: `नमस्कार! मैं आपको ${productName} के बारे में जानकारी देना चाहती हूँ। आपके कोई सवाल हों तो पूछ सकते हैं।`,
        Simple: `नमस्ते! यह ${productName} है। क्या आप इसके बारे में और जानना चाहेंगे?`
      },

      Tamil: {
        Friendly: `வணக்கம்! ${productName} பற்றி தெரிந்துகொள்ள விரும்புகிறீர்களா? இதன் விவரங்களை உங்களிடம் பகிர முடியும்.`,
        Professional: `வணக்கம்! ${productName} பற்றிய தகவல்களை உங்களுடன் பகிர விரும்புகிறேன். ஏதேனும் கேள்விகள் இருந்தால் கேளுங்கள்.`,
        Simple: `வணக்கம்! இது ${productName}. இதைப் பற்றி மேலும் தெரிந்துகொள்ள விரும்புகிறீர்களா?`
      }
    };

    const pitch =
      pitchTemplates[language]?.[pitchType] ||
      pitchTemplates.English[pitchType];

    const newMessages = [
      ...messages,
      {
        id: Date.now(),
        type: "user",
        text: `Generate a ${pitchType.toLowerCase()} sales pitch for ${productName} in ${language}.`
      },
      {
        id: Date.now() + 1,
        type: "ai",
        text: pitch
      }
    ];

    setMessages(newMessages);
    setLoading(false);
  }

  function copyPitch(text) {
    navigator.clipboard.writeText(text);
  }

  return (
    <div className="dashboard-layout">
      <Sidebar
        user={user}
        activePage="AI Assistant"
        setActivePage={onNavigate}
        onLogout={onLogout}
      />

      <main className="dashboard-main">
        <Topbar user={user} title="AI Sales Assistant" />

        <div className="dashboard-content">

          {/* Heading */}
          <div>
            <h1 className="page-heading">AI Sales Assistant</h1>

            <p className="page-subtitle">
              Generate personalized product pitches in your preferred language.
            </p>
          </div>

          {/* AI banner */}
          <div
            style={{
              background: "linear-gradient(120deg, #176B45, #239B69)",
              color: "white",
              borderRadius: 16,
              padding: 25,
              marginTop: 25,
              display: "flex",
              alignItems: "center",
              gap: 18
            }}
          >
            <div
              style={{
                background: "rgba(255,255,255,0.17)",
                padding: 15,
                borderRadius: 14
              }}
            >
              <Sparkles size={30} />
            </div>

            <div>
              <h2 style={{ fontSize: 19, fontWeight: 800 }}>
                Your multilingual sales companion
              </h2>

              <p style={{ fontSize: 12, opacity: 0.9, marginTop: 7 }}>
                Create simple and customer-friendly sales pitches for your products.
              </p>
            </div>
          </div>

          {/* Pitch settings */}
          <section className="section-card" style={{ marginTop: 25 }}>
            <h2 className="section-title">
              <Sparkles
                size={18}
                color="#176B45"
                style={{ verticalAlign: "middle", marginRight: 8 }}
              />
              Generate a Sales Pitch
            </h2>

            <p className="section-description">
              Choose a product, language and communication style.
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: 18,
                marginTop: 22
              }}
            >
              {/* Product */}
              <div className="form-group">
                <label className="form-label">Select Product</label>

                <select
                  className="form-input"
                  value={productId}
                  onChange={(event) => setProductId(event.target.value)}
                >
                  {demoProducts.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Language */}
              <div className="form-group">
                <label className="form-label">
                  <Languages
                    size={14}
                    style={{ verticalAlign: "middle", marginRight: 5 }}
                  />
                  Preferred Language
                </label>

                <select
                  className="form-input"
                  value={language}
                  onChange={(event) => setLanguage(event.target.value)}
                >
                  <option value="Telugu">Telugu</option>
                  <option value="Hindi">Hindi</option>
                  <option value="English">English</option>
                  <option value="Tamil">Tamil</option>
                </select>
              </div>

              {/* Pitch style */}
              <div className="form-group">
                <label className="form-label">Communication Style</label>

                <select
                  className="form-input"
                  value={pitchType}
                  onChange={(event) => setPitchType(event.target.value)}
                >
                  <option value="Friendly">Friendly</option>
                  <option value="Professional">Professional</option>
                  <option value="Simple">Simple</option>
                </select>
              </div>
            </div>

            <button
              className="btn btn-primary"
              style={{ marginTop: 20 }}
              onClick={generatePitch}
              disabled={loading || !selectedItem}
            >
              <Sparkles size={16} />
              {loading ? "Generating..." : "Generate Sales Pitch"}
            </button>

            <p style={{ fontSize: 11, color: "#77847C", marginTop: 12 }}>
              Demo mode: sample multilingual templates are used. Live AI
              generation will be connected through the Python service.
            </p>
          </section>

          {/* Conversation */}
          <section className="section-card" style={{ marginTop: 25 }}>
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
                  <MessageCircle
                    size={18}
                    color="#176B45"
                    style={{ verticalAlign: "middle", marginRight: 8 }}
                  />
                  Conversation
                </h2>

                <p className="section-description">
                  Your generated sales pitches appear here.
                </p>
              </div>

              {messages.length > 0 && (
                <button
                  className="btn btn-outline"
                  onClick={() => setMessages([])}
                >
                  <RefreshCw size={14} />
                  Clear
                </button>
              )}
            </div>

            {messages.length === 0 ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "45px 15px",
                  color: "#77847C"
                }}
              >
                <Bot size={42} color="#239B69" />

                <h3 style={{ fontSize: 15, marginTop: 12 }}>
                  Your AI assistant is ready!
                </h3>

                <p style={{ fontSize: 12, marginTop: 7 }}>
                  Select a product and generate your first sales pitch.
                </p>
              </div>
            ) : (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 18,
                  marginTop: 22
                }}
              >
                {messages.map((message) => (
                  <div
                    key={message.id}
                    style={{
                      display: "flex",
                      justifyContent:
                        message.type === "user" ? "flex-end" : "flex-start",
                      gap: 10
                    }}
                  >
                    {message.type === "ai" && (
                      <div
                        style={{
                          background: "#E9F5EE",
                          padding: 9,
                          borderRadius: 50,
                          height: 38
                        }}
                      >
                        <Bot color="#176B45" size={20} />
                      </div>
                    )}

                    <div
                      style={{
                        maxWidth: "80%",
                        background:
                          message.type === "user" ? "#176B45" : "#F1F6F2",
                        color: message.type === "user" ? "white" : "#25352B",
                        padding: 16,
                        borderRadius: 14,
                        fontSize: 13,
                        lineHeight: 1.8,
                        whiteSpace: "pre-wrap"
                      }}
                    >
                      {message.text}

                      {message.type === "ai" && (
                        <button
                          onClick={() => copyPitch(message.text)}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 6,
                            border: "none",
                            background: "transparent",
                            color: "#176B45",
                            marginTop: 12,
                            cursor: "pointer",
                            fontSize: 11
                          }}
                        >
                          <Copy size={13} />
                          Copy pitch
                        </button>
                      )}
                    </div>

                    {message.type === "user" && (
                      <div
                        style={{
                          background: "#E9EFEB",
                          padding: 9,
                          borderRadius: 50,
                          height: 38
                        }}
                      >
                        <User color="#53635A" size={20} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Disclaimer */}
          <p
            style={{
              fontSize: 11,
              color: "#77847C",
              marginTop: 18,
              lineHeight: 1.7
            }}
          >
            Note: This is a frontend prototype. Generated text uses predefined
            examples and is not connected to a live AI model yet.
          </p>

        </div>
      </main>
    </div>
  );
}

export default AIAssistant;

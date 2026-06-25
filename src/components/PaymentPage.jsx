import React, { useState } from "react";
import { Lock, CreditCard, ShieldCheck } from "lucide-react";

const PLANS = [
  { id: "mobile", name: "Mobile", price: 149, resolution: "480p", screens: 1 },
  { id: "basic", name: "Basic", price: 199, resolution: "720p", screens: 1 },
  { id: "standard", name: "Standard", price: 499, resolution: "1080p", screens: 2 },
  { id: "premium", name: "Premium", price: 649, resolution: "4K+HDR", screens: 4 },
];

const inputStyle = {
  width: "100%",
  boxSizing: "border-box",
  background: "#fff",
  border: "1px solid #ccc",
  borderRadius: 4,
  color: "#000",
  fontSize: 15,
  padding: "13px 14px",
  marginBottom: 14,
  outline: "none",
};

const label = {
  fontSize: 13,
  fontWeight: 600,
  color: "#333",
  marginBottom: 6,
  display: "block",
};

function formatCardNumber(value) {
  const digits = value.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(.{4})/g, "$1 ").trim();
}

function formatExpiry(value) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

export default function PaymentPage({ onComplete, onBack }) {
  const [selectedPlan, setSelectedPlan] = useState("standard");
  const [name, setName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [country, setCountry] = useState("India");
  const [zip, setZip] = useState("");
  const [errors, setErrors] = useState({});
  const [processing, setProcessing] = useState(false);

  const plan = PLANS.find((p) => p.id === selectedPlan);

  function validate() {
    const e = {};
    if (!name.trim()) e.name = "Name on card is required";
    const digits = cardNumber.replace(/\s/g, "");
    if (digits.length !== 16) e.cardNumber = "Enter a valid 16-digit card number";
    if (!/^\d{2}\/\d{2}$/.test(expiry)) e.expiry = "Enter expiry as MM/YY";
    if (!/^\d{3,4}$/.test(cvv)) e.cvv = "Enter a valid CVV";
    if (!zip.trim()) e.zip = "Postal/ZIP code is required";
    return e;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      onComplete && onComplete({ plan });
    }, 1200);
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f3f3f3",
        fontFamily: "'Helvetica Neue', Helvetica, Arial, system-ui, sans-serif",
      }}
    >
      {/* Top bar */}
      <div
        style={{
          background: "#fff",
          borderBottom: "1px solid #e5e5e5",
          padding: "18px 0",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div style={{ width: "100%", maxWidth: 900, display: "flex", alignItems: "center", padding: "0 24px" }}>
          <span style={{ color: "#e50914", fontWeight: 800, fontSize: 26, letterSpacing: "1px" }}>
            STREAMIX
          </span>
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 24px 80px" }}>
        {/* Step indicator */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#737373", fontSize: 14, marginBottom: 24 }}>
          <span>STEP 2 OF 3</span>
        </div>
        <h1 style={{ fontSize: 30, fontWeight: 700, margin: "0 0 8px", color: "#000" }}>
          Set up your payment
        </h1>
        <p style={{ color: "#555", fontSize: 15, marginBottom: 32 }}>
          To finish signing up, choose a plan and enter your payment details below.
        </p>

        <div style={{ display: "flex", gap: 40, flexWrap: "wrap" }}>
          {/* Left: form */}
          <form onSubmit={handleSubmit} style={{ flex: "1 1 460px" }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, margin: "0 0 16px", color: "#000" }}>
              1. Choose your plan
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10, marginBottom: 32 }}>
              {PLANS.map((p) => (
                <label
                  key={p.id}
                  style={{
                    border: selectedPlan === p.id ? "2px solid #e50914" : "1px solid #ccc",
                    borderRadius: 6,
                    padding: "14px 16px",
                    cursor: "pointer",
                    background: selectedPlan === p.id ? "#fff5f5" : "#fff",
                  }}
                >
                  <input
                    type="radio"
                    name="plan"
                    value={p.id}
                    checked={selectedPlan === p.id}
                    onChange={() => setSelectedPlan(p.id)}
                    style={{ marginRight: 8 }}
                  />
                  <span style={{ fontWeight: 700, color: "#000" }}>{p.name}</span>
                  <div style={{ fontSize: 13, color: "#666", marginTop: 4 }}>
                    ₹{p.price}/month · {p.resolution} · {p.screens} screen{p.screens > 1 ? "s" : ""}
                  </div>
                </label>
              ))}
            </div>

            <h2 style={{ fontSize: 18, fontWeight: 700, margin: "0 0 16px", color: "#000" }}>
              2. Add your card
            </h2>

            <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
              <div
                style={{
                  flex: 1,
                  border: "1px solid #ccc",
                  borderRadius: 4,
                  padding: "10px",
                  textAlign: "center",
                  fontSize: 13,
                  color: "#333",
                  background: "#fff",
                }}
              >
                Credit / Debit card
              </div>
              <div
                style={{
                  flex: 1,
                  border: "1px solid #ccc",
                  borderRadius: 4,
                  padding: "10px",
                  textAlign: "center",
                  fontSize: 13,
                  color: "#999",
                  background: "#f5f5f5",
                }}
              >
                UPI / Net banking
              </div>
            </div>

            <label style={label}>Name on card</label>
            <input
              style={inputStyle}
              placeholder="As it appears on your card"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            {errors.name && <div style={errorText}>{errors.name}</div>}

            <label style={label}>Card number</label>
            <div style={{ position: "relative" }}>
              <input
                style={{ ...inputStyle, paddingLeft: 40 }}
                placeholder="1234 5678 9012 3456"
                value={cardNumber}
                onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                inputMode="numeric"
              />
              <CreditCard size={18} style={{ position: "absolute", left: 12, top: 14, color: "#888" }} />
            </div>
            {errors.cardNumber && <div style={errorText}>{errors.cardNumber}</div>}

            <div style={{ display: "flex", gap: 12 }}>
              <div style={{ flex: 1 }}>
                <label style={label}>Expiration date</label>
                <input
                  style={inputStyle}
                  placeholder="MM/YY"
                  value={expiry}
                  onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                  inputMode="numeric"
                />
                {errors.expiry && <div style={errorText}>{errors.expiry}</div>}
              </div>
              <div style={{ flex: 1 }}>
                <label style={label}>CVV</label>
                <input
                  style={inputStyle}
                  placeholder="123"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))}
                  inputMode="numeric"
                  type="password"
                />
                {errors.cvv && <div style={errorText}>{errors.cvv}</div>}
              </div>
            </div>

            <h2 style={{ fontSize: 18, fontWeight: 700, margin: "24px 0 16px", color: "#000" }}>
              3. Billing details
            </h2>

            <label style={label}>Country</label>
            <select
              style={inputStyle}
              value={country}
              onChange={(e) => setCountry(e.target.value)}
            >
              <option>India</option>
              <option>United States</option>
              <option>United Kingdom</option>
              <option>Canada</option>
              <option>Australia</option>
            </select>

            <label style={label}>Postal / ZIP code</label>
            <input
              style={inputStyle}
              placeholder="e.g. 641001"
              value={zip}
              onChange={(e) => setZip(e.target.value)}
            />
            {errors.zip && <div style={errorText}>{errors.zip}</div>}

            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 8,
                fontSize: 12,
                color: "#666",
                margin: "16px 0 24px",
              }}
            >
              <Lock size={14} style={{ marginTop: 2, flexShrink: 0 }} />
              <span>
                Your payment is encrypted and processed securely. This is a demo form — no real
                charge will be made and no card data is stored or sent anywhere.
              </span>
            </div>

            <div style={{ display: "flex", gap: 12 }}>
              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  style={{
                    flex: "0 0 auto",
                    background: "#fff",
                    color: "#000",
                    border: "1px solid #ccc",
                    borderRadius: 4,
                    padding: "14px 24px",
                    fontSize: 16,
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Back
                </button>
              )}
              <button
                type="submit"
                disabled={processing}
                style={{
                  flex: 1,
                  background: processing ? "#999" : "#e50914",
                  color: "#fff",
                  border: "none",
                  borderRadius: 4,
                  padding: "14px 0",
                  fontSize: 16,
                  fontWeight: 700,
                  cursor: processing ? "default" : "pointer",
                }}
              >
                {processing ? "Processing..." : `Start membership — ₹${plan.price}/mo`}
              </button>
            </div>
          </form>

          {/* Right: order summary */}
          <div style={{ flex: "0 1 280px", minWidth: 240 }}>
            <div
              style={{
                background: "#fff",
                border: "1px solid #e5e5e5",
                borderRadius: 6,
                padding: 20,
              }}
            >
              <h3 style={{ fontSize: 15, fontWeight: 700, margin: "0 0 14px", color: "#000" }}>
                Order summary
              </h3>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: "#333", marginBottom: 8 }}>
                <span>{plan.name} plan</span>
                <span>₹{plan.price}.00</span>
              </div>
              <div style={{ fontSize: 12, color: "#888", marginBottom: 14 }}>
                {plan.resolution} · {plan.screens} screen{plan.screens > 1 ? "s" : ""} at a time
              </div>
              <hr style={{ border: "none", borderTop: "1px solid #eee", margin: "12px 0" }} />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 15, fontWeight: 700, color: "#000" }}>
                <span>Total due today</span>
                <span>₹{plan.price}.00</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 16, fontSize: 12, color: "#888" }}>
                <ShieldCheck size={14} />
                <span>Cancel anytime, no commitment.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const errorText = {
  color: "#e50914",
  fontSize: 12,
  marginTop: -10,
  marginBottom: 12,
};

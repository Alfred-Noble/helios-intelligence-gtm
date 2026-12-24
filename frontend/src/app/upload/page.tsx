"use client";

import { useState } from "react";
import ProtectedRoute from "../components/ProtectedRoute";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://helios-backend-5jy0.onrender.com";

const COLUMNS = [
  "full_name", "headline", "company", "industry",
  "location", "linkedin_url", "email", "bio"
];

const HEADERS = COLUMNS.join(",");

const SAMPLE =
  "Test Lead,Head of Sales,Demo Co,Insurance,Bengaluru,https://example.com/test,test@example.com,Leads insurance sales";

const box = {
  background: "rgba(148,163,184,0.06)",
  border: "1px solid rgba(148,163,184,0.18)",
  borderRadius: "14px",
  padding: "20px",
  marginTop: "24px"
};

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState("");

  async function uploadCSV() {
    if (!file) {
      setMessage("Choose a CSV file first.");
      return;
    }

    setMessage("Uploading...");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch(`${API_BASE}/leads/upload-csv`, {
        method: "POST",
        body: formData
      });
      const data = await response.json();
      setMessage(JSON.stringify(data, null, 2));
    } catch {
      setMessage(
        "Upload failed. Check the column names and fill every cell, then try again."
      );
    }
  }

  return (
    <ProtectedRoute>
      <main style={{ maxWidth: "900px", margin: "auto", padding: "40px 20px" }}>
        <div className="card">
          <h1 className="hero-title">CSV Import Center</h1>
          <p style={{ color: "#94a3b8", marginTop: "8px" }}>
            Import prospects directly into Helios Intelligence.
          </p>

          <div style={box}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "12px",
                alignItems: "center"
              }}
            >
              <strong>Required columns</strong>
              <a
                href={`data:text/csv;charset=utf-8,${encodeURIComponent(
                  `${HEADERS}\n${SAMPLE}\n`
                )}`}
                download="helios_template.csv"
                style={{
                  color: "#93c5fd",
                  border: "1px solid #3b82f6",
                  borderRadius: "10px",
                  padding: "8px 14px",
                  fontSize: "14px",
                  textDecoration: "none"
                }}
              >
                ↓ Download template
              </a>
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "8px",
                marginTop: "16px"
              }}
            >
              {COLUMNS.map((column) => (
                <code
                  key={column}
                  style={{
                    background: "rgba(96,165,250,0.14)",
                    color: "#bfdbfe",
                    borderRadius: "999px",
                    padding: "6px 12px",
                    fontSize: "13px"
                  }}
                >
                  {column}
                </code>
              ))}
            </div>

            <p style={{ color: "#94a3b8", margin: "20px 0 8px" }}>
              Example row
            </p>
            <pre
              style={{
                overflowX: "auto",
                background: "#0b1020",
                borderRadius: "10px",
                padding: "14px",
                fontSize: "13px"
              }}
            >
              {SAMPLE}
            </pre>
          </div>

          <div style={box}>
            <input
              type="file"
              accept=".csv"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              style={{ width: "100%" }}
            />
            <button
              className="btn-primary"
              onClick={uploadCSV}
              style={{ marginTop: "16px" }}
            >
              Upload CSV
            </button>
          </div>
        </div>

        <div className="card" style={{ marginTop: "30px" }}>
          <h2>Import Status</h2>
          <pre style={{ whiteSpace: "pre-wrap", marginTop: "16px" }}>
            {message || "No uploads yet."}
          </pre>
        </div>
      </main>
    </ProtectedRoute>
  );
}

"use client";

import { useState } from "react";
import ProtectedRoute from "../components/ProtectedRoute";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://helios-backend-5jy0.onrender.com";

const HEADERS =
  "full_name,headline,company,industry,location,email,linkedin_url";

const SAMPLE =
  "Test Lead,Head of Sales,Demo Co,Insurance,Bengaluru,test@example.com,https://example.com/test";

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
      <main style={{ maxWidth: "900px", margin: "auto", padding: "40px" }}>
        <div className="card">
          <h1 className="hero-title">CSV Import Center</h1>

          <p style={{ color: "#94a3b8" }}>
            Import prospects directly into Helios Intelligence.
          </p>

          <br />

          <p>Your first row must have these column names:</p>
          <pre style={{ whiteSpace: "pre-wrap" }}>{HEADERS}</pre>

          <p>Example row:</p>
          <pre style={{ whiteSpace: "pre-wrap" }}>{SAMPLE}</pre>

          <a
            href={`data:text/csv;charset=utf-8,${encodeURIComponent(
              `${HEADERS}\n${SAMPLE}\n`
            )}`}
            download="helios_template.csv"
            style={{ textDecoration: "underline" }}
          >
            Download template
          </a>

          <br />
          <br />

          <input
            type="file"
            accept=".csv"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />

          <br />
          <br />

          <button className="btn-primary" onClick={uploadCSV}>
            Upload CSV
          </button>
        </div>

        <div className="card" style={{ marginTop: "30px" }}>
          <h2>Import Status</h2>
          <br />
          <pre style={{ whiteSpace: "pre-wrap" }}>
            {message || "No uploads yet."}
          </pre>
        </div>
      </main>
    </ProtectedRoute>
  );
}

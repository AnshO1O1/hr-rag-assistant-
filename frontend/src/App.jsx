import { useState } from "react";

const API_BASE = "http://127.0.0.1:8000";

export default function App() {
  const [file, setFile] = useState(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [sources, setSources] = useState([]);
  const [loading, setLoading] = useState(false);

  const uploadFile = async () => {
    if (!file) return alert("Please select a document");

    const formData = new FormData();
    formData.append("file", file);

    await fetch(`${API_BASE}/upload`, {
      method: "POST",
      body: formData,
    });

    alert("Document uploaded successfully");
  };

  const askQuestion = async () => {
    if (!question.trim()) return;

    setLoading(true);
    setAnswer("");
    setSources([]);

    const res = await fetch(`${API_BASE}/ask`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
    });

    const data = await res.json();
    setAnswer(data.answer);
    setSources(data.sources || []);
    setLoading(false);
  };

  return (
    <div style={styles.app}>
      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <h2 style={styles.logo}>HR Assist</h2>
        <p style={styles.sideText}>Internal Tools</p>

        <div style={styles.nav}>
          <div style={styles.navItem}>📄 Document Upload</div>
          <div style={styles.navItem}>💬 Ask HR</div>
        </div>
      </aside>

      {/* Main Content */}
      <main style={styles.main}>
        <h1 style={styles.pageTitle}>AI-Powered HR Onboarding Assistant</h1>
        <p style={styles.pageSubtitle}>
          Centralized access to HR policies, benefits, and company guidelines.
        </p>

        {/* Upload Card */}
        <div style={styles.card}>
          <h3>Admin: Upload HR Policy</h3>
          <p style={styles.cardDesc}>
            Upload official HR documents (PDF, DOCX, TXT) to build the knowledge base.
          </p>

          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
          />

          <button style={styles.primaryBtn} onClick={uploadFile}>
            Upload Document
          </button>
        </div>

        {/* Ask Card */}
        <div style={styles.card}>
          <h3>Employee: Ask a Question</h3>
          <p style={styles.cardDesc}>
            Ask questions about leave, benefits, work-from-home, or company policies.
          </p>

          <input
            style={styles.textInput}
            placeholder="e.g. How many vacation days do I get?"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />

          <button style={styles.primaryBtn} onClick={askQuestion}>
            Ask HR Assistant
          </button>
        </div>

        {/* Answer Card */}
        {loading && <p style={styles.loading}>Analyzing documents…</p>}

        {answer && (
          <div style={styles.answerCard}>
            <h3>Answer</h3>
            <p style={styles.answerText}>{answer}</p>

            {sources.length > 0 && (
              <>
                <h4 style={{ marginTop: 20 }}>Source Documents</h4>
                <ul>
                  {sources.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const styles = {
  app: {
    display: "flex",
    minHeight: "100vh",
    fontFamily: "Inter, Segoe UI, sans-serif",
    background: "#f4f6f9",
  },
  sidebar: {
    width: 240,
    background: "#0f172a",
    color: "#fff",
    padding: 20,
  },
  logo: {
    marginBottom: 5,
  },
  sideText: {
    fontSize: 13,
    color: "#94a3b8",
    marginBottom: 30,
  },
  nav: {
    marginTop: 20,
  },
  navItem: {
    padding: "10px 0",
    fontSize: 15,
    color: "#e5e7eb",
  },
  main: {
    flex: 1,
    padding: 40,
  },
  pageTitle: {
    marginBottom: 5,
  },
  pageSubtitle: {
    color: "#555",
    marginBottom: 30,
  },
  card: {
    background: "#ffffff",
    padding: 25,
    borderRadius: 10,
    boxShadow: "0 4px 14px rgba(0,0,0,0.06)",
    marginBottom: 30,
  },
  cardDesc: {
    color: "#555",
    fontSize: 14,
    marginBottom: 15,
  },
  textInput: {
    width: "100%",
    padding: 10,
    borderRadius: 6,
    border: "1px solid #ccc",
    marginBottom: 12,
  },
  primaryBtn: {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "10px 18px",
    borderRadius: 6,
    cursor: "pointer",
  },
  loading: {
    fontStyle: "italic",
    color: "#555",
  },
  answerCard: {
    background: "#eef2ff",
    padding: 25,
    borderRadius: 10,
    boxShadow: "0 4px 14px rgba(0,0,0,0.05)",
  },
  answerText: {
    marginTop: 10,
    lineHeight: 1.6,
  },
};

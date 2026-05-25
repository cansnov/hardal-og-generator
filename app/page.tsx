"use client";

import { useState, useRef, useCallback } from "react";
import JSZip from "jszip";

interface PostMeta {
  id: string;
  title: string;
  author: string;
  category: string;
  date: string;
}

const CATEGORIES = [
  "Blog", "Engineering", "Product", "Marketing",
  "Analytics", "Case Study", "Tutorial", "News",
];

const CATEGORY_COLORS: Record<string, string> = {
  Engineering: "#A082FF",
  Product: "#2563EB",
  Marketing: "#E1FF82",
  Analytics: "#00C48C",
  "Case Study": "#F59E0B",
  Tutorial: "#10B981",
  News: "#EF4444",
  Blog: "#E1FF82",
};

const defaultPost: PostMeta = {
  id: "1",
  title: "How Server-Side Tracking Recovers Your Lost Conversion Data",
  author: "Hardal Team",
  category: "Analytics",
  date: "May 2026",
};

function buildOgUrl(base: string, post: PostMeta): string {
  const params = new URLSearchParams({
    title: post.title,
    author: post.author,
    category: post.category,
    date: post.date,
  });
  return `${base}/api/og?${params.toString()}`;
}

export default function Home() {
  const [post, setPost] = useState<PostMeta>(defaultPost);
  const [bulkPosts, setBulkPosts] = useState<PostMeta[]>([]);
  const [tab, setTab] = useState<"single" | "bulk">("single");
  const [downloading, setDownloading] = useState<string | null>(null);
  const [bulkDownloading, setBulkDownloading] = useState(false);
  const [zipDownloading, setZipDownloading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const base = typeof window !== "undefined" ? window.location.origin : "";
  const previewUrl = buildOgUrl(base, post);

  const downloadImage = useCallback(async (p: PostMeta) => {
    setDownloading(p.id);
    try {
      const url = buildOgUrl(base, p);
      const res = await fetch(url);
      const blob = await res.blob();
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      const slug = p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 50);
      a.download = `hardal-og-${slug}.png`;
      a.click();
    } finally {
      setDownloading(null);
    }
  }, [base]);

  const downloadAll = useCallback(async () => {
    setBulkDownloading(true);
    for (const p of bulkPosts) {
      await downloadImage(p);
      await new Promise((r) => setTimeout(r, 300));
    }
    setBulkDownloading(false);
  }, [bulkPosts, downloadImage]);

  const downloadZip = useCallback(async () => {
    setZipDownloading(true);
    try {
      const zip = new JSZip();
      for (const p of bulkPosts) {
        const url = buildOgUrl(base, p);
        const res = await fetch(url);
        const blob = await res.blob();
        const slug = p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 50);
        zip.file(`hardal-og-${slug}.png`, blob);
      }
      const content = await zip.generateAsync({ type: "blob" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(content);
      a.download = "hardal-og-images.zip";
      a.click();
    } finally {
      setZipDownloading(false);
    }
  }, [bulkPosts, base]);

  const parseCSV = (text: string): PostMeta[] => {
    const lines = text.trim().split("\n");
    const headers = lines[0].split(",").map((h) => h.trim().toLowerCase().replace(/"/g, ""));
    return lines.slice(1).map((line, i) => {
      const vals = line.split(",").map((v) => v.trim().replace(/"/g, ""));
      const row: Record<string, string> = {};
      headers.forEach((h, idx) => { row[h] = vals[idx] || ""; });
      return {
        id: String(i + 1),
        title: row.title || row["post title"] || "Untitled",
        author: row.author || row["author name"] || "Hardal Team",
        category: row.category || "Blog",
        date: row.date || row["publish date"] || "",
      };
    });
  };

  const handleFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const parsed = parseCSV(ev.target?.result as string);
      setBulkPosts(parsed);
      setTab("bulk");
    };
    reader.readAsText(file);
  };

  const handleCSV = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const badgeColor = CATEGORY_COLORS[post.category] ?? "#E1FF82";
  const badgeTextDark = ["Marketing", "Blog", "Case Study"].includes(post.category);

  return (
    <>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --navy: #141020;
          --purple: #A082FF;
          --green: #E1FF82;
          --surface: #1C1828;
          --surface2: #241F33;
          --surface3: #2E2844;
          --border: rgba(160,130,255,0.15);
          --text: #FFFFFF;
          --text-dim: rgba(255,255,255,0.5);
          --text-faint: rgba(255,255,255,0.25);
          --radius: 16px;
          --radius-sm: 10px;
        }
        body {
          background: var(--navy);
          color: var(--text);
          font-family: 'Geist', -apple-system, BlinkMacSystemFont, sans-serif;
          min-height: 100vh;
        }
        input, textarea, select {
          font-family: inherit;
          font-size: 15px;
          color: var(--text);
          background: var(--surface3);
          border: 1.5px solid var(--border);
          border-radius: var(--radius-sm);
          padding: 12px 14px;
          width: 100%;
          outline: none;
          transition: border-color 0.2s;
          -webkit-appearance: none;
        }
        input:focus, textarea:focus, select:focus {
          border-color: var(--purple);
        }
        textarea { resize: vertical; min-height: 80px; line-height: 1.5; }
        select { cursor: pointer; }
        button { font-family: inherit; cursor: pointer; border: none; }
        .fab {
          position: fixed;
          bottom: 24px;
          right: 20px;
          left: 20px;
          background: var(--green);
          color: var(--navy);
          font-size: 16px;
          font-weight: 800;
          padding: 17px;
          border-radius: 100px;
          text-align: center;
          box-shadow: 0 8px 32px rgba(225,255,130,0.3);
          transition: transform 0.15s, box-shadow 0.15s;
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .fab:active { transform: scale(0.97); }
        .fab:disabled { opacity: 0.6; }
        @media (min-width: 768px) {
          .fab { display: none; }
        }
        .chip {
          display: inline-flex;
          align-items: center;
          padding: 4px 12px;
          border-radius: 100px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }
        .preview-img {
          width: 100%;
          aspect-ratio: 1200/630;
          border-radius: var(--radius-sm);
          display: block;
          background: var(--surface3);
          object-fit: cover;
        }
        .card {
          background: var(--surface);
          border: 1.5px solid var(--border);
          border-radius: var(--radius);
          padding: 20px;
        }
        .field { margin-bottom: 16px; }
        .label {
          display: block;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          color: var(--text-dim);
          margin-bottom: 7px;
        }
        .tab-bar {
          display: flex;
          background: var(--surface2);
          border-radius: 100px;
          padding: 4px;
          gap: 4px;
          width: fit-content;
          margin-bottom: 20px;
        }
        .tab-btn {
          padding: 9px 20px;
          border-radius: 100px;
          font-size: 14px;
          font-weight: 600;
          transition: all 0.2s;
          white-space: nowrap;
        }
        .tab-btn.active {
          background: var(--purple);
          color: var(--navy);
        }
        .tab-btn:not(.active) {
          background: transparent;
          color: var(--text-dim);
        }
        .section-title {
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          color: var(--text-dim);
          margin-bottom: 12px;
        }
        .drop-zone {
          border: 2px dashed var(--border);
          border-radius: var(--radius);
          padding: 40px 24px;
          text-align: center;
          transition: border-color 0.2s, background 0.2s;
          cursor: pointer;
        }
        .drop-zone.over {
          border-color: var(--purple);
          background: rgba(160,130,255,0.06);
        }
        .btn-secondary {
          background: var(--surface3);
          color: var(--text);
          border: 1.5px solid var(--border);
          border-radius: var(--radius-sm);
          padding: 10px 18px;
          font-size: 13px;
          font-weight: 600;
          transition: background 0.15s;
        }
        .btn-secondary:active { background: var(--surface2); }
        .bulk-dl-btn {
          background: var(--purple);
          color: var(--navy);
          font-weight: 800;
          font-size: 14px;
          padding: 12px 24px;
          border-radius: var(--radius-sm);
          transition: opacity 0.15s;
        }
        .bulk-dl-btn:disabled { opacity: 0.6; }
        table { width: 100%; border-collapse: collapse; font-size: 13px; }
        th { text-align: left; padding: 10px 12px; color: var(--text-dim); font-weight: 600; border-bottom: 1px solid var(--border); }
        td { padding: 10px 12px; border-bottom: 1px solid rgba(255,255,255,0.04); color: rgba(255,255,255,0.8); vertical-align: middle; }
        .api-box {
          background: var(--surface2);
          border: 1.5px solid var(--border);
          border-radius: var(--radius-sm);
          padding: 14px 16px;
          margin-top: 16px;
        }
        @media (min-width: 768px) {
          .desktop-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 24px;
            align-items: start;
          }
          .desktop-dl-btn {
            display: flex !important;
          }
        }
        .desktop-dl-btn {
          display: none;
          background: var(--green);
          color: var(--navy);
          font-weight: 800;
          font-size: 15px;
          padding: 15px;
          border-radius: var(--radius-sm);
          width: 100%;
          align-items: center;
          justify-content: center;
          gap: 8px;
          margin-top: 8px;
          transition: opacity 0.15s;
        }
        .desktop-dl-btn:disabled { opacity: 0.6; }
      `}</style>

      {/* Header */}
      <header style={{ padding: "20px 20px 0", maxWidth: 900, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, paddingBottom: 20, borderBottom: "1.5px solid var(--border)" }}>
          <div style={{ width: 38, height: 38, background: "var(--green)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <svg width="22" height="22" viewBox="0 0 512 512" fill="none">
              <path d="M363.511 188.242C367.886 183.867 375.066 183.866 379.441 188.242L379.526 188.157C401.491 210.217 401.492 245.936 379.526 267.909L267.947 379.522C245.894 401.493 210.186 401.493 188.22 379.522C183.845 375.145 183.846 367.964 188.22 363.587L363.511 188.242Z" fill="#141020"/>
              <path d="M243.967 132.479C266.02 110.507 301.729 110.507 323.694 132.479C328.069 136.855 328.069 144.036 323.694 148.414L148.404 323.758C144.028 328.134 136.849 328.134 132.474 323.758C110.509 301.698 110.509 265.979 132.474 244.006L243.967 132.479Z" fill="#141020"/>
            </svg>
          </div>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 18, fontWeight: 800, color: "var(--green)" }}>hardal</span>
              <span style={{ color: "var(--text-faint)" }}>/</span>
              <span style={{ fontSize: 14, color: "var(--text-dim)" }}>OG Generator</span>
            </div>
            <p style={{ fontSize: 11, color: "var(--text-faint)", marginTop: 2 }}>Generate 1200×630 Open Graph images</p>
          </div>
        </div>
      </header>

      {/* Main */}
      <main style={{ padding: "20px 20px 120px", maxWidth: 900, margin: "0 auto" }}>

        {/* Tabs */}
        <div className="tab-bar">
          <button className={`tab-btn ${tab === "single" ? "active" : ""}`} onClick={() => setTab("single")}>
            Single Post
          </button>
          <button className={`tab-btn ${tab === "bulk" ? "active" : ""}`} onClick={() => setTab("bulk")}>
            Bulk / CSV {bulkPosts.length > 0 && `(${bulkPosts.length})`}
          </button>
        </div>

        {/* SINGLE TAB */}
        {tab === "single" && (
          <div className="desktop-grid">
            {/* Form */}
            <div className="card">
              <p className="section-title">Post Details</p>

              <div className="field">
                <label className="label">Title</label>
                <textarea
                  value={post.title}
                  onChange={(e) => setPost({ ...post, title: e.target.value })}
                  placeholder="Blog post title..."
                  rows={3}
                />
              </div>

              <div className="field">
                <label className="label">Author</label>
                <input
                  value={post.author}
                  onChange={(e) => setPost({ ...post, author: e.target.value })}
                  placeholder="Author name"
                />
              </div>

              <div className="field">
                <label className="label">Category</label>
                <div style={{ position: "relative" }}>
                  <select
                    value={post.category}
                    onChange={(e) => setPost({ ...post, category: e.target.value })}
                    style={{ paddingRight: 36 }}
                  >
                    {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                  </select>
                  <div style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
                    <div className="chip" style={{ background: badgeColor, color: badgeTextDark ? "#141020" : "#fff", fontSize: 10 }}>
                      {post.category}
                    </div>
                  </div>
                </div>
              </div>

              <div className="field" style={{ marginBottom: 0 }}>
                <label className="label">Date</label>
                <input
                  value={post.date}
                  onChange={(e) => setPost({ ...post, date: e.target.value })}
                  placeholder="e.g. May 2026"
                />
              </div>

              {/* Desktop download button */}
              <button
                className="desktop-dl-btn"
                onClick={() => downloadImage(post)}
                disabled={!!downloading}
              >
                {downloading ? "⏳ Downloading..." : "⬇ Download Image (1200×630)"}
              </button>
            </div>

            {/* Preview */}
            <div>
              <p className="section-title">Live Preview</p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={previewUrl}
                src={previewUrl}
                alt="OG Preview"
                className="preview-img"
              />
              <p style={{ fontSize: 11, color: "var(--text-faint)", marginTop: 8 }}>
                Updates automatically · PNG 1200×630px
              </p>

              <div className="api-box">
                <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", color: "var(--text-dim)", marginBottom: 7 }}>API Endpoint</p>
                <code style={{ fontSize: 11, color: "var(--purple)", wordBreak: "break-all", lineHeight: 1.6 }}>
                  /api/og?title=...&author=...&category=...&date=...
                </code>
              </div>
            </div>
          </div>
        )}

        {/* BULK TAB */}
        {tab === "bulk" && (
          <div>
            <div
              className={`drop-zone ${dragOver ? "over" : ""}`}
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
                const file = e.dataTransfer.files[0];
                if (file) handleFile(file);
              }}
            >
              <div style={{ fontSize: 40, marginBottom: 12 }}>📂</div>
              <p style={{ fontWeight: 700, fontSize: 15, marginBottom: 6 }}>Drop CSV here or tap to upload</p>
              <p style={{ color: "var(--text-dim)", fontSize: 13 }}>
                Columns: <code style={{ color: "var(--purple)" }}>title, author, category, date</code>
              </p>
              <input ref={fileInputRef} type="file" accept=".csv" style={{ display: "none" }} onChange={handleCSV} />
            </div>

            <div style={{ display: "flex", gap: 10, marginTop: 14, flexWrap: "wrap" }}>
              <button
                className="btn-secondary"
                onClick={() => {
                  const csv = `title,author,category,date\n"How Server-Side Tracking Recovers Lost Data","Berkay Demirbaş","Engineering","May 2026"\n"GDPR Compliance Guide for E-Commerce Brands","Hardal Team","Marketing","April 2026"\n"Cookieless Analytics: The Complete Guide 2026","Barış Gürbüzler","Tutorial","March 2026"`;
                  const blob = new Blob([csv], { type: "text/csv" });
                  const a = document.createElement("a");
                  a.href = URL.createObjectURL(blob);
                  a.download = "hardal-og-sample.csv";
                  a.click();
                }}
              >
                ⬇ Sample CSV
              </button>
              {bulkPosts.length > 0 && (
                <button className="btn-secondary" onClick={() => setBulkPosts([])}>
                  Clear ({bulkPosts.length})
                </button>
              )}
            </div>

            {bulkPosts.length > 0 && (
              <>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 28, marginBottom: 12, flexWrap: "wrap", gap: 10 }}>
                  <p style={{ fontWeight: 700, fontSize: 15 }}>{bulkPosts.length} posts loaded</p>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button className="btn-secondary" onClick={downloadAll} disabled={bulkDownloading || zipDownloading}>
                      {bulkDownloading ? "⏳ Downloading..." : "⬇ Download All"}
                    </button>
                    <button className="bulk-dl-btn" onClick={downloadZip} disabled={zipDownloading || bulkDownloading}>
                      {zipDownloading ? "⏳ Zipping..." : "⬇ Download ZIP"}
                    </button>
                  </div>
                </div>

                <div className="card" style={{ padding: 0, overflowX: "auto" }}>
                  <table>
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Title</th>
                        <th style={{ display: "none" }}>Author</th>
                        <th>Category</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {bulkPosts.map((p) => (
                        <tr key={p.id}>
                          <td style={{ color: "var(--text-faint)", width: 36 }}>{p.id}</td>
                          <td style={{ maxWidth: 200 }}>
                            <span style={{ fontSize: 13 }}>{p.title.length > 45 ? p.title.slice(0, 42) + "…" : p.title}</span>
                          </td>
                          <td>
                            <span
                              className="chip"
                              style={{
                                background: CATEGORY_COLORS[p.category] ?? "#E1FF82",
                                color: ["Marketing","Blog","Case Study"].includes(p.category) ? "#141020" : "#fff",
                                fontSize: 10,
                              }}
                            >
                              {p.category}
                            </span>
                          </td>
                          <td style={{ textAlign: "right" }}>
                            <button
                              onClick={() => downloadImage(p)}
                              disabled={downloading === p.id}
                              style={{ background: "transparent", color: "var(--purple)", fontSize: 20, padding: "4px 8px", fontWeight: 700 }}
                            >
                              {downloading === p.id ? "⏳" : "⬇"}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>
        )}
      </main>

      {/* FAB — mobile only */}
      {tab === "single" && (
        <button
          className="fab"
          onClick={() => downloadImage(post)}
          disabled={!!downloading}
        >
          {downloading ? "⏳ Downloading..." : "⬇ Download Image (1200×630)"}
        </button>
      )}
      {tab === "bulk" && bulkPosts.length > 0 && (
        <button
          className="fab"
          onClick={downloadZip}
          disabled={zipDownloading || bulkDownloading}
        >
          {zipDownloading ? "⏳ Zipping..." : `⬇ Download ZIP (${bulkPosts.length})`}
        </button>
      )}
    </>
  );
}

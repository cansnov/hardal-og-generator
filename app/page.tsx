"use client";

import { useState, useRef, useCallback } from "react";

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

  const handleCSV = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target?.result as string;
      const parsed = parseCSV(text);
      setBulkPosts(parsed);
      setTab("bulk");
    };
    reader.readAsText(file);
  };

  // Styles
  const s = {
    container: { maxWidth: 960, margin: "0 auto", padding: "40px 20px" },
    header: { display: "flex", alignItems: "center", gap: 14, marginBottom: 40 },
    logo: { width: 36, height: 36, background: "#E1FF82", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" },
    logoText: { fontSize: 22, fontWeight: 700, color: "#E1FF82" },
    tabs: { display: "flex", gap: 4, marginBottom: 32, background: "#1a1a1a", borderRadius: 10, padding: 4, width: "fit-content" },
    tab: (active: boolean): React.CSSProperties => ({
      padding: "8px 22px", borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: "pointer",
      background: active ? "#E1FF82" : "transparent",
      color: active ? "#141020" : "#888",
      border: "none", transition: "all 0.15s",
    }),
    grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 } as React.CSSProperties,
    card: { background: "#1a1a1a", borderRadius: 16, padding: 28 },
    label: { display: "block", fontSize: 12, fontWeight: 600, color: "#888", marginBottom: 8, textTransform: "uppercase" as const, letterSpacing: "0.5px" },
    input: { width: "100%", background: "#252525", border: "1px solid #333", borderRadius: 8, padding: "10px 14px", color: "#fff", fontSize: 15, outline: "none", boxSizing: "border-box" as const, fontFamily: "inherit" },
    select: { width: "100%", background: "#252525", border: "1px solid #333", borderRadius: 8, padding: "10px 14px", color: "#fff", fontSize: 15, outline: "none", boxSizing: "border-box" as const, fontFamily: "inherit" },
    textarea: { width: "100%", background: "#252525", border: "1px solid #333", borderRadius: 8, padding: "10px 14px", color: "#fff", fontSize: 15, outline: "none", boxSizing: "border-box" as const, fontFamily: "inherit", resize: "vertical" as const, minHeight: 80 },
    btnPrimary: { background: "#E1FF82", color: "#141020", border: "none", borderRadius: 8, padding: "12px 24px", fontSize: 15, fontWeight: 700, cursor: "pointer", width: "100%" },
    btnSecondary: { background: "#252525", color: "#fff", border: "1px solid #333", borderRadius: 8, padding: "10px 20px", fontSize: 14, fontWeight: 600, cursor: "pointer" },
    previewWrap: { borderRadius: 12, overflow: "hidden", background: "#252525", aspectRatio: "1200/630" },
    fieldGap: { marginBottom: 18 },
    sectionTitle: { fontSize: 20, fontWeight: 700, marginBottom: 24, color: "#fff" },
    csvZone: { border: "2px dashed #333", borderRadius: 12, padding: "40px 24px", textAlign: "center" as const, cursor: "pointer", transition: "border-color 0.15s" },
    tableWrap: { overflowX: "auto" as const, marginTop: 24 },
    table: { width: "100%", borderCollapse: "collapse" as const, fontSize: 13 },
    th: { textAlign: "left" as const, padding: "10px 12px", color: "#888", fontWeight: 600, borderBottom: "1px solid #2a2a2a", whiteSpace: "nowrap" as const },
    td: { padding: "10px 12px", borderBottom: "1px solid #1f1f1f", color: "#ccc", verticalAlign: "middle" as const },
  };

  return (
    <div style={s.container}>
      {/* Header */}
      <div style={s.header}>
        <div style={s.logo}>
          <svg width="22" height="22" viewBox="0 0 512 512" fill="none">
            <path d="M363.511 188.242C367.886 183.867 375.066 183.866 379.441 188.242L379.526 188.157C401.491 210.217 401.492 245.936 379.526 267.909L267.947 379.522C245.894 401.493 210.186 401.493 188.22 379.522C183.845 375.145 183.846 367.964 188.22 363.587L363.511 188.242Z" fill="#141020"/>
            <path d="M243.967 132.479C266.02 110.507 301.729 110.507 323.694 132.479C328.069 136.855 328.069 144.036 323.694 148.414L148.404 323.758C144.028 328.134 136.849 328.134 132.474 323.758C110.509 301.698 110.509 265.979 132.474 244.006L243.967 132.479Z" fill="#141020"/>
          </svg>
        </div>
        <span style={s.logoText}>hardal</span>
        <span style={{ color: "#444", fontSize: 18, marginLeft: 4 }}>/</span>
        <span style={{ color: "#888", fontSize: 16 }}>OG Image Generator</span>
      </div>

      {/* Tabs */}
      <div style={s.tabs}>
        <button style={s.tab(tab === "single")} onClick={() => setTab("single")}>Single Post</button>
        <button style={s.tab(tab === "bulk")} onClick={() => setTab("bulk")}>Bulk / CSV {bulkPosts.length > 0 && `(${bulkPosts.length})`}</button>
      </div>

      {/* SINGLE TAB */}
      {tab === "single" && (
        <div style={s.grid}>
          {/* Form */}
          <div style={s.card}>
            <p style={s.sectionTitle}>Post Metadata</p>

            <div style={s.fieldGap}>
              <label style={s.label}>Title</label>
              <textarea
                style={s.textarea}
                value={post.title}
                onChange={(e) => setPost({ ...post, title: e.target.value })}
                placeholder="Blog post title..."
                rows={3}
              />
            </div>

            <div style={s.fieldGap}>
              <label style={s.label}>Author</label>
              <input
                style={s.input}
                value={post.author}
                onChange={(e) => setPost({ ...post, author: e.target.value })}
                placeholder="Author name"
              />
            </div>

            <div style={s.fieldGap}>
              <label style={s.label}>Category</label>
              <select
                style={s.select}
                value={post.category}
                onChange={(e) => setPost({ ...post, category: e.target.value })}
              >
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>

            <div style={{ ...s.fieldGap, marginBottom: 28 }}>
              <label style={s.label}>Date</label>
              <input
                style={s.input}
                value={post.date}
                onChange={(e) => setPost({ ...post, date: e.target.value })}
                placeholder="e.g. May 2026"
              />
            </div>

            <button style={s.btnPrimary} onClick={() => downloadImage(post)} disabled={!!downloading}>
              {downloading === post.id ? "Downloading..." : "⬇ Download Image (1200×630)"}
            </button>

            <p style={{ marginTop: 14, fontSize: 12, color: "#555", textAlign: "center" }}>
              PNG • 1200 × 630px • OG-ready
            </p>
          </div>

          {/* Preview */}
          <div>
            <p style={{ ...s.sectionTitle, marginBottom: 14 }}>Live Preview</p>
            <div style={s.previewWrap}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewUrl}
                alt="OG Preview"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>
            <p style={{ marginTop: 10, fontSize: 12, color: "#555" }}>
              Preview updates automatically as you type.
            </p>

            {/* API info */}
            <div style={{ marginTop: 20, background: "#1a1a1a", borderRadius: 10, padding: 16 }}>
              <p style={{ fontSize: 12, color: "#888", fontWeight: 600, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.5px" }}>API Endpoint</p>
              <code style={{ fontSize: 11, color: "#E1FF82", wordBreak: "break-all" }}>
                /api/og?title=...&author=...&category=...&date=...
              </code>
            </div>
          </div>
        </div>
      )}

      {/* BULK TAB */}
      {tab === "bulk" && (
        <div>
          {/* CSV Upload zone */}
          <div
            style={s.csvZone}
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const file = e.dataTransfer.files[0];
              if (file) {
                const reader = new FileReader();
                reader.onload = (ev) => {
                  const parsed = parseCSV(ev.target?.result as string);
                  setBulkPosts(parsed);
                };
                reader.readAsText(file);
              }
            }}
          >
            <p style={{ fontSize: 32, marginBottom: 8 }}>📂</p>
            <p style={{ color: "#ccc", fontSize: 16, fontWeight: 600, margin: "0 0 6px" }}>
              Drop CSV here or click to upload
            </p>
            <p style={{ color: "#555", fontSize: 13, margin: 0 }}>
              Required columns: <code style={{ color: "#E1FF82" }}>title, author, category, date</code>
            </p>
            <input ref={fileInputRef} type="file" accept=".csv" style={{ display: "none" }} onChange={handleCSV} />
          </div>

          {/* Sample CSV download */}
          <div style={{ marginTop: 16, display: "flex", gap: 12, alignItems: "center" }}>
            <button
              style={s.btnSecondary}
              onClick={() => {
                const csv = `title,author,category,date
"How Server-Side Tracking Recovers Lost Data","Berkay Demirbaş","Engineering","May 2026"
"GDPR Compliance Guide for E-Commerce Brands","Hardal Team","Marketing","April 2026"
"Cookieless Analytics: The Complete Guide 2026","Barış Gürbüzler","Tutorial","March 2026"`;
                const blob = new Blob([csv], { type: "text/csv" });
                const a = document.createElement("a");
                a.href = URL.createObjectURL(blob);
                a.download = "hardal-og-sample.csv";
                a.click();
              }}
            >
              ⬇ Download Sample CSV
            </button>
            {bulkPosts.length > 0 && (
              <button
                style={{ ...s.btnSecondary, borderColor: "#E1FF82", color: "#E1FF82" }}
                onClick={() => setBulkPosts([])}
              >
                Clear ({bulkPosts.length} posts)
              </button>
            )}
          </div>

          {/* Bulk table */}
          {bulkPosts.length > 0 && (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 32, marginBottom: 4 }}>
                <p style={{ color: "#ccc", fontSize: 16, fontWeight: 600, margin: 0 }}>
                  {bulkPosts.length} posts loaded
                </p>
                <button
                  style={{ ...s.btnPrimary, width: "auto", padding: "10px 28px" }}
                  onClick={downloadAll}
                  disabled={bulkDownloading}
                >
                  {bulkDownloading ? "Downloading..." : `⬇ Download All (${bulkPosts.length})`}
                </button>
              </div>

              <div style={s.tableWrap}>
                <table style={s.table}>
                  <thead>
                    <tr>
                      <th style={s.th}>#</th>
                      <th style={s.th}>Title</th>
                      <th style={s.th}>Author</th>
                      <th style={s.th}>Category</th>
                      <th style={s.th}>Date</th>
                      <th style={s.th}>Preview</th>
                      <th style={s.th}>Download</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bulkPosts.map((p) => (
                      <tr key={p.id}>
                        <td style={{ ...s.td, color: "#555" }}>{p.id}</td>
                        <td style={{ ...s.td, maxWidth: 260 }}>{p.title.length > 60 ? p.title.slice(0, 57) + "..." : p.title}</td>
                        <td style={s.td}>{p.author}</td>
                        <td style={s.td}>
                          <span style={{ background: "#252525", padding: "3px 10px", borderRadius: 100, fontSize: 12 }}>{p.category}</span>
                        </td>
                        <td style={{ ...s.td, whiteSpace: "nowrap" }}>{p.date}</td>
                        <td style={s.td}>
                          <a
                            href={buildOgUrl(base, p)}
                            target="_blank"
                            rel="noreferrer"
                            style={{ color: "#E1FF82", fontSize: 12, textDecoration: "none" }}
                          >
                            Preview ↗
                          </a>
                        </td>
                        <td style={s.td}>
                          <button
                            onClick={() => downloadImage(p)}
                            disabled={downloading === p.id}
                            style={{ background: "transparent", border: "none", color: "#888", cursor: "pointer", fontSize: 18, padding: "2px 6px" }}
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
    </div>
  );
}

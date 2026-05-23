import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const title = searchParams.get("title") || "Untitled Post";
  const author = searchParams.get("author") || "Hardal Team";
  const category = searchParams.get("category") || "Blog";
  const date = searchParams.get("date") || "";

  const categoryColors: Record<string, { bg: string; text: string }> = {
    Engineering:  { bg: "#A082FF", text: "#ffffff" },
    Product:      { bg: "#2563EB", text: "#ffffff" },
    Marketing:    { bg: "#E1FF82", text: "#141020" },
    Analytics:    { bg: "#00C48C", text: "#ffffff" },
    "Case Study": { bg: "#F59E0B", text: "#141020" },
    Tutorial:     { bg: "#10B981", text: "#ffffff" },
    News:         { bg: "#EF4444", text: "#ffffff" },
    Blog:         { bg: "#E1FF82", text: "#141020" },
  };
  const badge = categoryColors[category] ?? { bg: "#E1FF82", text: "#141020" };
  const displayTitle = title.length > 72 ? title.slice(0, 69) + "..." : title;
  const fontSize = displayTitle.length > 50 ? 50 : 60;
  const initial = author.charAt(0).toUpperCase();

  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          background: "#141020",
          display: "flex",
          flexDirection: "column",
          padding: "56px 70px",
        }}
      >
        {/* TOP: logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 44,
              height: 44,
              background: "#E1FF82",
              borderRadius: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="26" height="26" viewBox="0 0 512 512" fill="none">
              <path d="M363.511 188.242C367.886 183.867 375.066 183.866 379.441 188.242L379.526 188.157C401.491 210.217 401.492 245.936 379.526 267.909L267.947 379.522C245.894 401.493 210.186 401.493 188.22 379.522C183.845 375.145 183.846 367.964 188.22 363.587L363.511 188.242Z" fill="#141020"/>
              <path d="M243.967 132.479C266.02 110.507 301.729 110.507 323.694 132.479C328.069 136.855 328.069 144.036 323.694 148.414L148.404 323.758C144.028 328.134 136.849 328.134 132.474 323.758C110.509 301.698 110.509 265.979 132.474 244.006L243.967 132.479Z" fill="#141020"/>
            </svg>
          </div>
          <span style={{ color: "#E1FF82", fontSize: 28, fontWeight: 700 }}>
            hardal
          </span>
        </div>

        {/* SPACER */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 24 }}>
          {/* category badge */}
          <div style={{ display: "flex", flexDirection: "row" }}>
            <div
              style={{
                display: "flex",
                background: badge.bg,
                color: badge.text,
                fontSize: 15,
                fontWeight: 700,
                padding: "6px 18px",
                borderRadius: 100,
              }}
            >
              {category.toUpperCase()}
            </div>
          </div>

          {/* title */}
          <div
            style={{
              color: "#ffffff",
              fontSize: fontSize,
              fontWeight: 800,
              lineHeight: 1.15,
              display: "flex",
              maxWidth: 1000,
            }}
          >
            {displayTitle}
          </div>
        </div>

        {/* BOTTOM: author + domain */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 24,
                background: "#1e2d1e",
                border: "2px solid #3a5a3a",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#E1FF82",
                fontSize: 20,
                fontWeight: 700,
              }}
            >
              {initial}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
              <span style={{ color: "#ffffff", fontSize: 18, fontWeight: 600 }}>
                {author}
              </span>
              <span style={{ color: "#555555", fontSize: 14 }}>
                {date}
              </span>
            </div>
          </div>
          <span style={{ color: "#444444", fontSize: 18 }}>
            usehardal.com
          </span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}

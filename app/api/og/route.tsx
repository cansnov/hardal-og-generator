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
    Engineering:  { bg: "#7C3AED", text: "#ffffff" },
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
  const fontSize = displayTitle.length > 50 ? 52 : 62;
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
          justifyContent: "space-between",
          padding: "56px 70px 48px 70px",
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

        {/* MIDDLE: category badge + title */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                background: badge.bg,
                color: badge.text,
                fontSize: 16,
                fontWeight: 700,
                padding: "7px 20px",
                borderRadius: 100,
              }}
            >
              {category.toUpperCase()}
            </div>
          </div>
          <div
            style={{
              color: "#ffffff",
              fontSize: fontSize,
              fontWeight: 800,
              lineHeight: 1.1,
              maxWidth: 980,
              display: "flex",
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
                width: 50,
                height: 50,
                borderRadius: 25,
                background: "rgba(225,255,130,0.15)",
                border: "2px solid rgba(225,255,130,0.35)",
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
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ color: "#ffffff", fontSize: 18, fontWeight: 600 }}>
                {author}
              </span>
              {date ? (
                <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, marginTop: 3 }}>
                  {date}
                </span>
              ) : null}
            </div>
          </div>
          <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 18 }}>
            usehardal.com
          </span>
        </div>

        {/* bottom accent bar */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: 400,
            height: 4,
            background: "#E1FF82",
          }}
        />
      </div>
    ),
    { width: 1200, height: 630 }
  );
}

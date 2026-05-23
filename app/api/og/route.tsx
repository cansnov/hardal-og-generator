import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const title = searchParams.get("title") || "Untitled Post";
  const author = searchParams.get("author") || "Hardal Team";
  const category = searchParams.get("category") || "Blog";
  const date = searchParams.get("date") || "";

  // Category color map
  const categoryColors: Record<string, string> = {
    Engineering: "#7C3AED",
    Product: "#2563EB",
    Marketing: "#E1FF82",
    Analytics: "#00C48C",
    "Case Study": "#F59E0B",
    Tutorial: "#10B981",
    News: "#EF4444",
    Blog: "#E1FF82",
  };
  const badgeColor = categoryColors[category] || "#E1FF82";
  const badgeText = ["Marketing", "Blog"].includes(category) ? "#141020" : "#ffffff";

  // Truncate title for display
  const displayTitle = title.length > 80 ? title.slice(0, 77) + "..." : title;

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
          padding: "60px 70px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background decorative circles */}
        <div
          style={{
            position: "absolute",
            top: -80,
            right: -80,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "rgba(225, 255, 130, 0.06)",
            border: "1px solid rgba(225, 255, 130, 0.12)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 40,
            right: 40,
            width: 220,
            height: 220,
            borderRadius: "50%",
            background: "rgba(225, 255, 130, 0.04)",
            border: "1px solid rgba(225, 255, 130, 0.08)",
            display: "flex",
          }}
        />

        {/* Top: Logo area */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {/* Hardal icon - using inline SVG paths */}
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
            <svg
              width="28"
              height="28"
              viewBox="0 0 512 512"
              fill="none"
            >
              <path
                d="M363.511 188.242C367.886 183.867 375.066 183.866 379.441 188.242L379.526 188.157C401.491 210.217 401.492 245.936 379.526 267.909L267.947 379.522C245.894 401.493 210.186 401.493 188.22 379.522C183.845 375.145 183.846 367.964 188.22 363.587L363.511 188.242Z"
                fill="#141020"
              />
              <path
                d="M243.967 132.479C266.02 110.507 301.729 110.507 323.694 132.479C328.069 136.855 328.069 144.036 323.694 148.414L148.404 323.758C144.028 328.134 136.849 328.134 132.474 323.758C110.509 301.698 110.509 265.979 132.474 244.006L243.967 132.479Z"
                fill="#141020"
              />
            </svg>
          </div>
          <span style={{ color: "#E1FF82", fontSize: 26, fontWeight: 700, letterSpacing: "-0.5px" }}>
            hardal
          </span>
        </div>

        {/* Middle: Title */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20, flex: 1, justifyContent: "center", paddingRight: 100 }}>
          {/* Category badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              background: badgeColor,
              color: badgeText,
              fontSize: 16,
              fontWeight: 700,
              padding: "6px 18px",
              borderRadius: 100,
              width: "fit-content",
              letterSpacing: "0.5px",
              textTransform: "uppercase",
            }}
          >
            {category}
          </div>

          {/* Title */}
          <div
            style={{
              color: "#ffffff",
              fontSize: displayTitle.length > 50 ? 52 : 62,
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-1px",
            }}
          >
            {displayTitle}
          </div>
        </div>

        {/* Bottom: Author + Date + domain */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {/* Author avatar placeholder */}
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                background: "rgba(225, 255, 130, 0.15)",
                border: "2px solid rgba(225, 255, 130, 0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#E1FF82",
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              {author.charAt(0).toUpperCase()}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <span style={{ color: "#ffffff", fontSize: 18, fontWeight: 600 }}>{author}</span>
              {date && (
                <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 15 }}>{date}</span>
              )}
            </div>
          </div>

          <div
            style={{
              color: "rgba(255,255,255,0.3)",
              fontSize: 18,
              fontWeight: 500,
              letterSpacing: "0.5px",
            }}
          >
            usehardal.com
          </div>
        </div>

        {/* Bottom accent line */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 4,
            background: "linear-gradient(90deg, #E1FF82 0%, transparent 60%)",
            display: "flex",
          }}
        />
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}

import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Hardal OG Image Generator",
  description: "Generate Open Graph images for Hardal blog posts",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui, -apple-system, sans-serif", background: "#0f0f0f", color: "#fff", minHeight: "100vh" }}>
        {children}
      </body>
    </html>
  );
}

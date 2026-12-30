import "./globals.css";

export const metadata = {
  title: "MLF — Developer & Creative Technologist",
  description: "Portfolio of MLF. Building thoughtful digital experiences through code, interaction and creative technology.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "MLF — Developer & Creative Technologist",
    description: "Selected work, experiments and digital experiences by MLF.",
    type: "website"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
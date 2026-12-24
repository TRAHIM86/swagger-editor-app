import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Swagger Editor App",
  description: "OpenAPI viewer and REST client",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header>HEADER</header>
        <main>{children}</main>
        <footer>FOOTER</footer>
      </body>
    </html>
  );
}

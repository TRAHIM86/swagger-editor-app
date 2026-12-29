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
        <main>{children}</main>
      </body>
    </html>
  );
}

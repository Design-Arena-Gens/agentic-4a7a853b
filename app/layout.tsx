export const metadata = {
  title: "SAP Fiori Tile Tutorial",
  description:
    "Step-by-step guide to create a Fiori tile for a TCode and assign it, with illustrative screenshots.",
};

import "./globals.css";
import { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="container">
            <h1>SAP Fiori: Create Tile for a TCode</h1>
            <p className="subtitle">
              End-to-end steps with detailed explanations and illustrative screenshots
            </p>
          </div>
        </header>
        <main className="container">{children}</main>
        <footer className="site-footer">
          <div className="container">
            <small>
              Note: Images are illustrative mockups to demonstrate the UI flow.
            </small>
          </div>
        </footer>
      </body>
    </html>
  );
}


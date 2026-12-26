import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Go Go Gorgeous — Beauty Without Compromise",
  description:
    "Shop 100% authentic makeup, skincare and beauty products at Go Go Gorgeous. Fast nationwide delivery, easy return and outlets in Banani, Dhanmondi, Uttara and Chittagong.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%234a0e22'/%3E%3Ctext x='32' y='44' font-family='Georgia,serif' font-size='34' fill='%23e9c48a' text-anchor='middle'%3EG%3C/text%3E%3C/svg%3E" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Great+Vibes&family=Jost:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

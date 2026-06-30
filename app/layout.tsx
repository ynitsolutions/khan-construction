import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Khan Construction – Your Dream, Our Responsibility",
  description: "Khan Construction builds homes, buildings and complexes across Uttar Pradesh with quality material, expert supervision and on-time delivery.",
  icons: {
    icon: '/assets/images/favicon-32.png',
    apple: '/assets/images/logo-icon-192.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}

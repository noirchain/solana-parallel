import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://review--solana-parallel.netlify.app"),
  title: "Solana Parallel | Run it again",
  description:
    "Take a confirmed Solana transaction and simulate the same instructions against the network as it is now. One transaction. Two states.",
  openGraph: {
    title: "Solana Parallel | Run it again",
    description: "The same transaction, another state of Solana.",
    images: ["/og-launch.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Solana Parallel",
    description: "The same transaction, another state of Solana.",
    images: ["/og-launch.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

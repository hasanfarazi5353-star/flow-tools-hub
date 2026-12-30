import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Flow Tools Hub",
  description: "Free Online Tools Hub",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kumar Amrendra Arya | Data Engineer",
  description: "Data Engineer with 5+ years building scalable Azure Databricks pipelines, PySpark ETL systems, and Delta Lake medallion architectures processing 30 GB+ daily. Azure DP-203 & Databricks certified.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

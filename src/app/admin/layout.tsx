import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: {
    default: "Admin Panel | The Iconic Bags",
    template: "%s | Admin — The Iconic Bags",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

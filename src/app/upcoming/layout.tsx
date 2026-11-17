import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "What's Next",
  description: "Updates on the next AI for ASIA speakers and programs.",
  alternates: {
    canonical: "/upcoming",
  },
};

export default function UpcomingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}

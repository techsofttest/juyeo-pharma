
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "JUYEO Lifesciences | Connecting Global Pharma Markets",
    template: "%s | JUYEO Lifesciences",
  },
  description:
    "JUYEO Lifesciences connects pharmaceutical manufacturers, suppliers, buyers and international markets through sourcing, supplier coordination and business development.",
  keywords: [
    "JUYEO Lifesciences",
    "pharmaceutical sourcing",
    "pharmaceutical exports",
    "global pharma markets",
    "nutraceuticals",
    "medical devices",
    "pharmaceutical trading",
  ],
  openGraph: {
    title: "JUYEO Lifesciences | Building Trust, Connecting Global Pharma Markets",
    description:
      "Creating meaningful pharmaceutical business connections across domestic and international markets.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

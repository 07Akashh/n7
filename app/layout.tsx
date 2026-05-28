import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "N7 | The New Foundation of Modern Banking",
  description: "N7 drives innovation and growth, providing seamless customer experience and operational excellence. Explore CB7 core banking and N7 digital banking solutions.",
  keywords: "N7, CB7, digital banking, core banking, fintech, open banking, loan origination, NBFC",
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/favicon.ico",
    apple: "/icon.svg",
  },
  openGraph: {
    title: "N7 | The New Foundation of Modern Banking",
    description: "We drive innovation and growth, provide seamless customer experience and operational excellence.",
    type: "website",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "N7 | The New Foundation of Modern Banking",
    description: "N7 drives innovation and growth, providing seamless customer experience and operational excellence.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#000D12" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

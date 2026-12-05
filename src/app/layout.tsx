import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://velarisstream.com"),
  title: "VelarisStream - Premium IPTV Streaming Service for USA & Canada",
  description:
    "Experience 20,000+ live TV channels and 100,000+ movies in 4K Ultra HD. Instant WhatsApp activation. No contracts. 99.9% uptime guarantee.",
  openGraph: {
    title: "VelarisStream - Premium Live TV & VOD Streaming Service",
    description:
      "Experience 20,000+ live TV channels and 100,000+ movies in 4K Ultra HD. Trusted by customers across the US and Canada.",
    images: [
      {
        url: "/social-preview.jpg",
        width: 1200,
        height: 630,
        alt: "VelarisStream streaming service homepage",
      },
    ],
  },
  keywords:
    "IPTV service, streaming TV, live TV, VelarisStream, premium streaming, USA IPTV, Canada streaming, free trial IPTV, 4K streaming",
};

export default function RootLayout({
  children,
}: {
  // Allow JSX intrinsic children
  children?: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta
          http-equiv="Content-Security-Policy"
          content="script-src 'self' 'unsafe-inline' 'unsafe-eval'; object-src 'none';"
        />
      </head>
      <body
        className="bg-[var(--background)] text-[var(--foreground)] min-h-screen"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
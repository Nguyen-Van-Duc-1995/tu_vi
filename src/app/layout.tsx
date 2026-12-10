import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteName = "Tử Vi Tân Luận";
const siteUrl = "https://tuvi.softsama.com";

const title = "Tân Luận - Lập Lá Số Tử Vi Đẩu Số";

const description =
  "Lập lá số Tử Vi Đẩu Số Tân Luận trực tuyến. " +
  "An sao tử vi, xem cung mệnh, đại hạn, lưu niên, " +
  "tam hợp và xung chiếu theo ngày giờ sinh.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title,
  description,

  applicationName: siteName,

  alternates: {
    canonical: siteUrl,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName,
    locale: "vi_VN",
    type: "website",
  },

  twitter: {
    card: "summary",
    title,
    description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
  themeColor: "#f3f3f0",
};

// Khai báo tên website cho Google
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteName,
  alternateName: ["Tân Luận", "Tử Vi Tân Luận"],
  url: `${siteUrl}/`,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" style={{ colorScheme: "only light" }}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />

        {children}
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { getSiteUrl } from "@/lib/site-url";

const siteUrl = getSiteUrl();
const title = "علاء عبدالخالق خليل | محامٍ وباحث قانوني – كفر الدوار، البحيرة";
const description =
  "الموقع المهني للأستاذ علاء عبدالخالق خليل، محامٍ وباحث قانوني بكفر الدوار – البحيرة. مجالات العمل: القضايا الجنائية والمدنية والأحوال الشخصية ومجلس الدولة.";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: title,
    template: "%s | علاء عبدالخالق خليل",
  },
  description,
  applicationName: "علاء عبدالخالق خليل — الموقع المهني",
  alternates: {
    canonical: "/",
  },
  authors: [{ name: "علاء عبدالخالق خليل" }],
  creator: "علاء عبدالخالق خليل",
  publisher: "علاء عبدالخالق خليل",
  category: "professional services",
  keywords: [
    "علاء عبدالخالق خليل",
    "محامٍ",
    "باحث قانوني",
    "محامي كفر الدوار",
    "محامي البحيرة",
    "القضايا الجنائية",
    "القضايا المدنية",
    "الأحوال الشخصية",
    "مجلس الدولة",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "ar_EG",
    url: "/",
    siteName: "علاء عبدالخالق خليل — الموقع المهني",
    title,
    description:
      "دراسة متأنية للوقائع، بحث قانوني، وشرح واضح للخطوات. مجالات العمل: الجنائي والمدني والأحوال الشخصية ومجلس الدولة.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "علاء عبدالخالق خليل — محامٍ وباحث قانوني",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/icons/favicon.svg",
    shortcut: "/icons/favicon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#08111c",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const personStructuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "علاء عبدالخالق خليل",
    jobTitle: "محامٍ وباحث قانوني",
    knowsAbout: ["القضايا الجنائية", "القضايا المدنية", "الأحوال الشخصية", "مجلس الدولة"],
    sameAs: [
      "https://t.me/AlaaAbdAlkhalek",
      "https://www.facebook.com/labdalkhalqkhlyl.2025",
      "https://www.instagram.com/alaa_abd_elkhalek74/",
      "https://x.com/AlaaAbd71607018",
    ],
  };

  return (
    <html lang="ar" dir="rtl" className="no-js">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personStructuredData) }}
        />
        {children}
      </body>
    </html>
  );
}

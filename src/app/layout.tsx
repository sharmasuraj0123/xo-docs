import { RootProvider } from "fumadocs-ui/provider/next";
import type { Metadata } from "next";
import "katex/dist/katex.css";
import "./global.css";
import { Geist, Geist_Mono } from "next/font/google";
import { GoogleAnalyticsProvider } from "@/components/google-analytics";
import { PostHogPageView, PostHogProvider } from "@/components/posthog";
import { appName, siteUrl } from "@/lib/shared";

// The same typefaces as the XO app, so the docs and the app read as one product.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: appName,
    template: `%s | ${appName}`,
  },
  description:
    "Documentation for XO — deploy apps, connect AI agents, and run them on Launchpad, and work with XO Spaces.",
  openGraph: {
    siteName: appName,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="flex flex-col min-h-screen">
        <RootProvider>
          <GoogleAnalyticsProvider />
          <PostHogProvider>
            <PostHogPageView />
            {children}
          </PostHogProvider>
        </RootProvider>
      </body>
    </html>
  );
}

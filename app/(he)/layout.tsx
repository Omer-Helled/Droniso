import type { ReactNode } from "react";
import type { Viewport } from "next";
import "../globals.css";
import { RootDocument } from "../root-document";
import { siteMetadata } from "@/lib/seo";

// Hebrew is the default language: its pages live at the root (/, /work ...).
export const ensureStatic = "navigation";
export const metadata = siteMetadata("he");
// viewportFit "cover": on iPhones the page runs edge to edge, under the status bar and the home indicator, so the
// intro video fills the whole screen. Content that must stay clear uses env(safe-area-inset-*) (see globals.css).
export const viewport: Viewport = { themeColor: "#0e0f10", colorScheme: "dark", viewportFit: "cover" };

export default function Layout({ children }: { children: ReactNode }) {
  return <RootDocument locale="he">{children}</RootDocument>;
}

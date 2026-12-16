import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AppProvider } from "@/components/AppContext";
import { Shell } from "@/components/Shell";

export const metadata: Metadata = {
  title: "Otorinolaringologiya — RTR | Axmedova Roxila",
  description:
    "Shahrisabz Abu Ali ibn Sino nomidagi jamoat salomatligi texnikumi — 50910302 Hamshiralik ishi yo‘nalishi uchun Otorinolaringologiya raqamli ta’lim resursi.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eef2f9" },
    { media: "(prefers-color-scheme: dark)", color: "#050a14" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz" data-theme="dark" suppressHydrationWarning>
      <body>
        <AppProvider>
          <Shell>{children}</Shell>
        </AppProvider>
      </body>
    </html>
  );
}

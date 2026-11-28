import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "PROJECT: BLACKOUT",
  description: "A cooperative survival-horror experience. Restore power. Stay quiet. Get out.",
  applicationName: "Project Blackout",
  themeColor: "#080a0c",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

import { Outfit, Archivo } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const archivo = Archivo({
  variable: "--font-head",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata = {
  title: "Clawmation — AI Automation for Local Businesses",
  description:
    "We set up AI agents that work like employees—handling workflow automation and random tasks for local businesses.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} ${archivo.variable}`}>
        {children}
      </body>
    </html>
  );
}

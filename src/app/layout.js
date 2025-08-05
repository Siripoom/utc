import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "UTC Stablecoin",
  description: "The Future of Stable Digital Currency",
  icons: {
    icon: "/UTOPIA_COIN.png",
    shortcut: "/UTOPIA_COIN.png",
    apple: "/UTOPIA_COIN.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}

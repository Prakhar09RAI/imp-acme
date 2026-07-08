import { Outfit, Playfair_Display } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata = {
  title: "ACME Farewell 2K26 | Official Invitation",
  description:
    "Celebrating the journey, memories, and legacy of our seniors. Official invitation by the ACME Society, Department of Electrical, Electronics and Communication Engineering, Galgotias University.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0B1220]">{children}</body>
    </html>
  );
}


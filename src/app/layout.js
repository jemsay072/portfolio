import { Montserrat, Poppins } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ['400','500','600','700'],
  variable: "--font-montserrat",
  display: "swap"
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ['400'],
  variable: "--font-poppins",
  display: "swap"
});

export const metadata = {
  title: "Jemson Sayre - Portfolio",
  description: "Explore the portfolio of Jemson Sayre, a Frontend Developer specializing in building responsive, user-focused web applications and scalable digital solutions.",
  icons: {
    icon: "/images/logo-icon-dark.png",
    shortcut: "/images/logo-icon-dark.png",
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${montserrat.variable} ${poppins.variable} antialiased leading-8 overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}

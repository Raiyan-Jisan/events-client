import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ToasterProvider from "./components/ToasterProvider";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Sohojog | Community Service Events in Dhaka",
  description:
    "Create, join and track social service events in your neighborhood.",
};

// পেজ লোডের আগেই সেভ করা থিম বসায়, ফলে ঝলকানি হয় না
const themeScript = `try{var t=localStorage.getItem("theme");if(t){document.documentElement.setAttribute("data-theme",t)}else if(window.matchMedia("(prefers-color-scheme: dark)").matches){document.documentElement.setAttribute("data-theme","seva-dark")}}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${poppins.className} flex min-h-screen flex-col bg-base-100 text-base-content`}
        suppressHydrationWarning
      >
        <Navbar />
        <main className="grow">{children}</main>
        <Footer />
        <ToasterProvider />
      </body>
    </html>
  );
}
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
    variable: "--font-poppins",
    subsets: ["latin"],
    weight: ["100", "200", "400", "700"],
});

export const metadata = {
    title: "Yellow Fish",
    description: "Creating unforgettable brand experiences",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" className={`${poppins.variable} h-full antialiased`}>
            <body className="min-h-full flex flex-col">{children}</body>
        </html>
    );
}

import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Projeto ilha",
  description: "projeto ilha nextjs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
         {children}
      </body>
    </html>
  );
}
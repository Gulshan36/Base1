import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Media Uploader | Image & Video to Base64",
  description: "Securely upload images and videos, convert to Base64 instantly, and generate shareable URLs without any database.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}

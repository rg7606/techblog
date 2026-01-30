import "./globals.css";

export const metadata = {
  title: "Tech Blog – Latest Web Development Articles",
  description:
    "A modern tech blog built with Next.js, featuring articles on web development and programming.",
  openGraph: {
    title: "Tech Blog",
    description: "Latest web development articles",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">{children}</body>
    </html>
  );
}

import "./globals.css";

export const metadata = {
  title: "Fahil Namia — Developer Portfolio",
  description:
    "Portfolio of Fahil Namia, a developer focused on building thoughtful web experiences and useful digital products.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

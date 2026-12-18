import "./globals.css";

export const metadata = {
  title: {
    default: "GUI Testin",
    template: "%s | GUI Testin",
  },
  description: "A clean Next.js application starter.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

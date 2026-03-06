import "./globals.css";

export const metadata = {
  title: "OSMAN DJULIC PICKA",
  description: "The ultimate old school homepage. Enter the void.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}

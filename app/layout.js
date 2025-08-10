import "./globals.css";

export const metadata = {
  title: "Reza Kamali's Portfolio",
  description: "A portfolio including an about, experience, and project section",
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

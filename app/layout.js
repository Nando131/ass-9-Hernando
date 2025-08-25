import './globals.css';
export default function RootLayout({
  children,
}) {
  return (
    <html lang="en">
      <body className="main-container">
        {children}
      </body>
    </html>
  );
}

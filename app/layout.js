import "./globals.css";

export const metadata = {
  title: "ANIMATRIX | Beyond Imagination",
  description: "An immersive world of interactive animations, 3D experiences and creative web design.",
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

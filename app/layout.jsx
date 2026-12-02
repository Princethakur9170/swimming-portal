import "./globals.css";
import Providers from "./providers";

export const metadata = {
  title: "Aquaguard Swimming Academy",
  description: "Swimming academy management portal",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body><Providers>{children}</Providers></body>
    </html>
  );
}

import "@/app/globals.css";
import PaperCanvas from "@/components/PaperCanvas";
import Footer from "@/components/Footer";
import { SITE_URL } from "@/lib/site";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "8coolguy's Workshop",
    template: "%s | 8coolguy's Workshop",
  },
  description:
    "8coolguy's projects in full-stack development, graphics, machine learning, embedded systems, and games.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "8coolguy's Workshop",
    title: "8coolguy's Workshop",
    description:
      "Projects in full-stack development, graphics, machine learning, embedded systems, and games.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <PaperCanvas />
        <div className="site-content">{children}</div>
        <Footer />
      </body>
    </html>
  );
}

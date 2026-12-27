import "bulma/css/bulma.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./globals.css";
import "./portal.css";
import { Header, Footer } from "./navigation";

export const metadata = {
  title: "Visai — Un avatar pour ChatGPT",
  description:
    "Visai, une extension Chrome qui donne un visage à vos conversations avec ChatGPT.",
  icons: { icon: "/visai.png" },
  robots: { index: false, follow: false },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" data-theme="dark">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "@fontsource-variable/open-sans/index.css";
import "./style.css";
import "./pages.css";
import "./mobile.css";
import { img } from "./data";
import { Store } from "./store";
import { Header, Footer } from "./shared";

export const metadata: Metadata = {
  title: { default: "Medicashop", template: "%s | Medicashop" },
  description:
    "Explore Medicashop, a pharmacy storefront design demo featuring personal care, everyday essentials and medical supplies.",
  icons: { icon: img("icon.png") },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        style={
          {
            "--pattern": "url(" + img("bg_img.png") + ")",
          } as React.CSSProperties
        }
      >
        <Store>
          <Header />
          <main id="main">{children}</main>
          <Footer buildYear={new Date().getUTCFullYear()} />
        </Store>
      </body>
    </html>
  );
}

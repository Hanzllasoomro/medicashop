"use client";
import { useState, useEffect, type FormEvent, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import {
  CircleAlert,
  Mail,
  Phone,
  ChevronDown,
  CircleUserRound,
  ShoppingBasket,
  Menu,
  X,
  Truck,
  ShieldPlus,
  CreditCard,
  Camera,
  MessageCircle,
} from "lucide-react";
import {
  img,
  url,
  photos,
  email,
  tel,
  phone,
  instagram,
  whatsapp,
  products,
  posts,
  productUrl,
  postUrl,
} from "./data";
import { useStore } from "./store";

function Logo() {
  return (
    <a href={url()} className="logo">
      <img
        src={img("logo_medicashop.png")}
        alt="Medicashop home"
        width="210"
        height="32"
      />
    </a>
  );
}
export function Social() {
  return (
    <div className="social">
      <a href={instagram} aria-label="Instagram">
        <Camera />
      </a>
      <a href={whatsapp} aria-label="WhatsApp">
        <MessageCircle />
      </a>
      <a href={"mailto:" + email} aria-label="Email">
        <Mail />
      </a>
      <a href={tel} aria-label="Call">
        <Phone />
      </a>
    </div>
  );
}
export function Header() {
  const { items, profile, ready } = useStore();
  const path = usePathname() || "/";
  const [menu, setMenu] = useState(false),
    [drop, setDrop] = useState("");
  useEffect(() => {
    function close(e: Event) {
      if (
        !e
          .composedPath()
          .some(
            (node) => node instanceof HTMLElement && node.tagName === "HEADER",
          )
      ) {
        setDrop("");
        setMenu(false);
      }
    }
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);
  function dropdown(label: string, links: string[][]) {
    const open = drop === label;
    return (
      <div className="dropdown">
        {label === "Shop" && <a href={url("shop")}>Shop</a>}
        <button
          aria-label={label + " menu"}
          aria-expanded={open}
          onClick={() => setDrop(open ? "" : label)}
        >
          {label === "Pages" && label}
          <ChevronDown />
        </button>
        {open && (
          <div className="submenu">
            {links.map(([name, href]) => (
              <a key={href} href={href}>
                {name}
              </a>
            ))}
          </div>
        )}
      </div>
    );
  }
  const nav = (label: string, key = "") => (
    <a
      className={path === "/" + (key ? key + "/" : "") ? "active" : ""}
      href={url(key)}
    >
      {label}
    </a>
  );
  return (
    <header
      data-ready={ready}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setDrop("");
          setMenu(false);
        }
      }}
    >
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="top">
        <div className="wrap row">
          <a href={url("shop")}>
            <CircleAlert /> Discount up to 35% for first purchase only this
            month.
          </a>
          <a href={"mailto:" + email}>
            <Mail />
            {email}
          </a>
          <a href={tel}>
            <Phone />
            {phone}
          </a>
        </div>
      </div>
      <div className="wrap row bar">
        <Logo />
        <nav aria-label="Main" className={menu ? "open" : ""}>
          {nav("Home")}
          {nav("About us", "about-us")}
          {dropdown("Shop", [
            ["Single product", productUrl(products[13])],
            ["Cart", url("cart")],
            ["Checkout", url("checkout")],
            ["Purchase summary", url("purchase-summary")],
          ])}
          {nav("Contact us", "contact-us")}
          {dropdown("Pages", [
            ["Team", url("team")],
            ["FAQ", url("faq")],
            ["Login page", url("login")],
            ["My Account", url("my-account")],
            ["Blog", url("blog")],
            ["Single post", postUrl(posts[4])],
            ["Error 404", url("error-404")],
          ])}
        </nav>
        <a aria-label="Account" href={url(profile ? "my-account" : "login")}>
          <CircleUserRound />
        </a>
        <a className="basket" aria-label="View cart" href={url("cart")}>
          <ShoppingBasket />
          <span>{Object.values(items).reduce((n, q) => n + q, 0)}</span>
        </a>
        <button
          className="mobile"
          aria-label="Navigation"
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
export function MessageForm({
  mode = "contact",
}: {
  mode?: "contact" | "support" | "newsletter";
}) {
  const [sent, setSent] = useState(false);
  const small = mode === "newsletter";
  function draft(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fields = new FormData(e.currentTarget);
    const subject = small
      ? "Medicashop newsletter signup"
      : String(fields.get("Subject"));
    const body = Array.from(fields, ([k, v]) => k + " — " + v).join("\n");
    window.location.href =
      "mailto:" +
      email +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);
    setSent(true);
  }
  return (
    <form className={"form " + (small ? "signup" : "panel")} onSubmit={draft}>
      {!small && (
        <h2>
          {mode === "support" ? "More help & support" : "Send us a message"}
        </h2>
      )}
      <div className="pair">
        <label>
          {!small && "Name"}
          <input required name="Name" placeholder="Name" autoComplete="name" />
        </label>
        {mode === "contact" ? (
          <label>
            Phone
            <input name="Phone" type="tel" placeholder="Phone" />
          </label>
        ) : (
          <label>
            {!small && "Email"}
            <input required name="Email" placeholder="Email" type="email" />
          </label>
        )}
      </div>
      {!small && (
        <>
          <label>
            Subject
            <input required name="Subject" placeholder="Subject" />
          </label>
          {mode === "contact" && (
            <label>
              Email
              <input type="email" required name="Email" placeholder="Email" />
            </label>
          )}
          <label>
            Message
            <textarea
              maxLength={1200}
              required
              name="Message"
              placeholder="Message"
              rows={4}
            />
          </label>
        </>
      )}
      <button className="btn">
        <Mail size={17} />
        {small ? "Sign up" : "Send message"}
      </button>
      <small role="status">
        {sent
          ? "Send the draft in your email app, or email " + email
          : "Opens your email app."}
      </small>
    </form>
  );
}
export function Footer({ buildYear }: { buildYear: number }) {
  const [year, setYear] = useState(buildYear);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return (
    <footer>
      <div className="newsletter">
        <div className="wrap">
          <h4>
            Sign up for our newsletter to get updates, news, insights and
            promotions.
          </h4>
          <MessageForm mode="newsletter" />
          <img src={img("doctor_1.png")} alt="" loading="lazy" />
        </div>
      </div>
      <div className="wrap">
        <div className="footgrid">
          <div>
            <Logo />
            <p>
              Find everyday essentials, personal care products and pharmacy
              supplies for your family.
            </p>
            <img
              width="270"
              src={img("Payment-Icon.png")}
              alt="Payment logos"
            />
          </div>
          <div>
            <h5>Company</h5>
            <a href={url("about-us")}>About us</a>
            <a href={url("team")}>Leadership</a>
            <a href={url("team") + "#careers"}>Careers</a>
            <a href={url("blog")}>Articles & News</a>
            <a href={url("legal")}>Legal Notices</a>
          </div>
          <div>
            <h5>Support</h5>
            <a href={url("faq") + "#support"}>Help center</a>
            <a href={url("faq")}>FAQ</a>
            <a href={url("contact-us")}>Ticket support</a>
            <a href={url("my-account")}>Customer Center</a>
          </div>
          <div>
            <h5>Get in touch</h5>
            <a href={instagram}>@hanzllasoomro</a>
            <a href={"mailto:" + email}>
              <Mail />
              {email}
            </a>
            <a href={tel}>
              <Phone />
              {phone}
            </a>
          </div>
        </div>
        <div className="row end">
          <span>
            © {year} Medicashop · Design by{" "}
            <a href={instagram}>Hanzlla Soomro</a>
          </span>
          <Social />
        </div>
      </div>
    </footer>
  );
}
export const backdrop = (name: string) => ({
  backgroundImage: "url(" + img(name) + ")",
});
export function Banner({
  title,
  subtitle,
  image = photos.pills,
  children,
}: {
  title: string;
  subtitle?: string;
  image?: string;
  children?: ReactNode;
}) {
  return (
    <section
      style={backdrop(image)}
      className={
        "banner cover " + (children ? "posthero" : subtitle ? "" : "compact")
      }
    >
      <div className="wrap">
        <h1>{title}</h1>
        {subtitle && <h4>{subtitle}</h4>}
        {children}
      </div>
    </section>
  );
}
export function Benefits() {
  return (
    <aside className="benefits panel center">
      <Truck />
      <h5>International Shipment</h5>
      <p>Find answers to delivery questions in our FAQ.</p>
      <ShieldPlus />
      <h5>30 Days Warranty</h5>
      <p>Check the FAQ for warranty and return details.</p>
      <CreditCard />
      <h5>Secure Payment</h5>
      <p>Review your total without entering card details.</p>
    </aside>
  );
}
export function Share({ compact = false }: { compact?: boolean }) {
  const [link, setLink] = useState("");
  useEffect(() => setLink(encodeURIComponent(location.href)), []);
  return (
    <div className="share">
      {compact && "Share it"}
      {[
        ["Facebook", "https://www.facebook.com/sharer/sharer.php?u="],
        ["Pinterest", "https://pinterest.com/pin/create/button/?url="],
        ["Twitter", "https://twitter.com/intent/tweet?url="],
        ["LinkedIn", "https://www.linkedin.com/sharing/share-offsite/?url="],
      ].map(([name, href]) => (
        <a
          className="btn"
          aria-label={name}
          key={name}
          target="_blank"
          rel="noreferrer"
          href={href + link}
        >
          {compact ? (name === "LinkedIn" ? "in" : name[0]) : name}
        </a>
      ))}
    </div>
  );
}

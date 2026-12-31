import products from "./products.json";
import posts from "./posts.json";
export { products, posts };
export type Product = (typeof products)[number];
export type Post = (typeof posts)[number];
export const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const url = (path = "") => base + "/" + (path ? path + "/" : "");
export const img = (file: string) => base + "/images/" + file;
export const productUrl = (p: Product) => url("product/" + p.slug);
export const postUrl = (p: Post) => url("blog/" + p.slug);
export const money = (amount: number) => "$" + (amount / 100).toFixed(2);
export const email = "soomrohanzlla@gmail.com",
  phone = "+92 3106387577",
  tel = "tel:+923106387577",
  instagram = "https://www.instagram.com/hanzllasoomro/",
  whatsapp = "https://wa.me/923106387577";
export const photos = {
  hero: "young-male-pharmacist-giving-prescription-medications-to-senior-female-customer-in-a-pharmacy.jpg",
  about: "two-pharmacists-working-together-at-pharmacy.jpg",
  pills:
    "top-view-of-various-medical-pills-and-instruments-on-green-background.jpg",
  call: "portrait-of-a-handsome-pharmacist-working-in-a-pharmacy.jpg",
  team: "diverse-group-of-kids-in-science-laboratory.jpg",
  value: "handsome-pharmacist-working-in-a-pharmacy.jpg",
  shelves: "medicine-products-placed-in-shelves-at-pharmacy.jpg",
  herbal:
    "making-herbal-dietary-supplement-in-lab-with-plant-leaves-health-and-beauty-concept.jpg",
};
export const pages: Record<string, string> = {
  "": "Home",
  "about-us": "About us",
  shop: "Shop",
  "contact-us": "Contact us",
  faq: "FAQ",
  team: "Team",
  blog: "Blog",
  login: "Login",
  cart: "Your Cart",
  checkout: "Checkout",
  "my-account": "My Account",
  "purchase-summary": "Purchase summary",
  legal: "Legal notices",
  "error-404": "Page not found",
};

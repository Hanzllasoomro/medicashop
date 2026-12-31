import { pages, products, posts } from "../data";
import { Home, About, Testimonials, Why, Logos } from "../sections";
import { Contact, Team, FAQ, Blog, Article, Legal } from "../info";
import { Catalog, Detail } from "../catalog";
import { Cart, Checkout, Login, Account, Summary } from "../checkout";
import NotFound from "../not-found";

export const dynamicParams = false;
export function generateStaticParams() {
  return [
    ...Object.keys(pages).map((key) => ({ path: key ? [key] : [] })),
    ...products.map((p) => ({ path: ["product", p.slug] })),
    ...posts.map((p) => ({ path: ["blog", p.slug] })),
  ];
}
type Props = { params: Promise<{ path?: string[] }> };
export async function generateMetadata({ params }: Props) {
  const [page = "", slug] = (await params).path || [];
  return {
    title: slug
      ? products.find((x) => x.slug === slug)?.name ||
        posts.find((x) => x.slug === slug)?.title
      : pages[page],
  };
}
export default async function Page({ params }: Props) {
  const [page = "", slug] = (await params).path || [];
  switch (page) {
    case "":
      return <Home />;
    case "about-us":
      return <About />;
    case "team":
      return <Team />;
    case "contact-us":
      return <Contact />;
    case "faq":
      return <FAQ />;
    case "blog":
      return slug ? (
        <Article post={posts.find((x) => x.slug === slug)!} />
      ) : (
        <Blog />
      );
    case "shop":
      return (
        <>
          <Catalog />
          <Testimonials />
          <Why />
          <Logos />
        </>
      );
    case "product":
      return <Detail p={products.find((x) => x.slug === slug)!} />;
    case "cart":
      return <Cart />;
    case "checkout":
      return <Checkout />;
    case "purchase-summary":
      return <Summary />;
    case "my-account":
      return <Account />;
    case "login":
      return <Login />;
    case "legal":
      return <Legal />;
    default:
      return <NotFound />;
  }
}

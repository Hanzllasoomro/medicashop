"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { products, url } from "./data";
export type Basket = Record<string, number>;
export type Order = {
  items: Basket;
  discount: boolean;
  id: string;
  date: string;
  method: string;
};
type Session = {
  items: Basket;
  discount: boolean;
  orders: Order[];
  profile: string;
};
const empty: Session = { items: {}, discount: false, orders: [], profile: "" };
const key = "medicashop-demo-v1";
const Context = createContext({
  ...empty,
  ready: false,
  update: (changes: Partial<Session>) => {},
  add: (slug: string, count: number) => {},
});
export const useStore = () => useContext(Context);
export function lines(items: Basket) {
  return products
    .filter((p) => items[p.slug] > 0)
    .map((product) => ({ product, count: items[product.slug] }));
}
export function totals({
  items,
  discount,
}: Pick<Session, "items" | "discount">) {
  const subtotal = lines(items).reduce(
    (sum, l) => sum + l.count * l.product.price,
    0,
  );
  const saving = discount ? Math.round(subtotal * 0.35) : 0;
  return { subtotal, saving, total: subtotal - saving };
}
export function Store({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState(empty);
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState("");
  useEffect(() => {
    function read() {
      try {
        setState({
          ...empty,
          ...JSON.parse(sessionStorage.getItem(key) || "{}"),
        });
      } catch {}
      setReady(true);
    }
    read();
    window.addEventListener("pageshow", read);
    return () => window.removeEventListener("pageshow", read);
  }, []);
  useEffect(() => {
    if (notice) {
      const timer = setTimeout(() => setNotice(""), 3500);
      return () => clearTimeout(timer);
    }
  }, [notice]);
  function update(changes: Partial<Session>) {
    const next = { ...state, ...changes };
    setState(next);
    try {
      sessionStorage.setItem(key, JSON.stringify(next));
    } catch {
      setNotice("Enable browser storage to keep your cart.");
    }
  }
  function add(slug: string, count: number) {
    const quantity = Math.min(99, (state.items[slug] || 0) + count);
    update({ items: { ...state.items, [slug]: quantity } });
    setNotice("Cart updated · " + quantity + " of this item");
  }
  return (
    <Context.Provider value={{ ...state, ready, update, add }}>
      {children}
      <div role="status">
        {notice && (
          <div className="toast">
            {notice} <a href={url("cart")}>View cart →</a>
          </div>
        )}
      </div>
    </Context.Provider>
  );
}

"use client";
import { Search, ZoomIn, X } from "lucide-react";
import { useState, useRef } from "react";
import { useStore } from "./store";
import { img, url, products, productUrl, money, type Product } from "./data";
import { Benefits, Share, backdrop } from "./shared";

function Price({ p }: { p: Product }) {
  return (
    <div className="price">
      {p.original !== p.price && <del>{money(p.original)}</del>}{" "}
      <strong>{money(p.price)}</strong>
    </div>
  );
}
export function Grid({
  items,
  five = false,
}: {
  items: Product[];
  five?: boolean;
}) {
  const { add } = useStore();
  return (
    <div className={"grid " + (five ? "five" : "")}>
      {items.map((p) => (
        <article key={p.slug} className="item">
          <a href={productUrl(p)}>
            <div className="photo">
              <img src={img(p.photos[0])} alt="" loading="lazy" />
              {p.original !== p.price && <span>Sale!</span>}
            </div>
            {p.name}
          </a>
          {p.slug === products[13].slug && <b className="stars">★★★★★</b>}
          <Price p={p} />
          <button className="btn" onClick={() => add(p.slug, 1)}>
            Add to cart
          </button>
        </article>
      ))}
    </div>
  );
}
export function Catalog() {
  const [query, setQuery] = useState(""),
    [sort, setSort] = useState("Default sorting");
  const result = products
    .filter((p) =>
      (p.name + " " + p.category)
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
    )
    .sort((a, b) =>
      sort === "Latest"
        ? 0
        : sort === "Lowest price"
          ? a.price - b.price
          : sort === "Highest price"
            ? b.price - a.price
            : a.name.localeCompare(b.name),
    );
  return (
    <>
      <section
        className="cover finder"
        style={backdrop("medical-background-banner.jpg")}
      >
        <div>
          <h1>Find Product</h1>
          <form
            className="search"
            onSubmit={(e) => {
              e.preventDefault();
              document.getElementById("results")?.scrollIntoView();
            }}
          >
            <input
              aria-label="Search products"
              type="search"
              placeholder="Search…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button className="btn" aria-label="Search">
              <Search />
            </button>
          </form>
        </div>
      </section>
      <section className="wrap results" id="results">
        <select
          value={sort}
          aria-label="Sort products"
          onChange={(e) => setSort(e.target.value)}
        >
          {["Default sorting", "Latest", "Lowest price", "Highest price"].map(
            (s) => (
              <option key={s}>{s}</option>
            ),
          )}
        </select>
        {result.length ? (
          <Grid items={result} />
        ) : (
          <div className="center">
            <p>No products found.</p>
            <button className="btn" onClick={() => setQuery("")}>
              Clear search
            </button>
          </div>
        )}
      </section>
    </>
  );
}
export function Detail({ p }: { p: Product }) {
  const [photo, setPhoto] = useState(p.photos[0]),
    [tab, setTab] = useState(0),
    [count, setCount] = useState("1");
  const { add } = useStore();
  const modal = useRef<HTMLDialogElement>(null);
  const rated = p.slug === products[13].slug;
  const related = products
    .filter((x) => x.slug !== p.slug)
    .reverse()
    .sort(
      (a, b) =>
        Number(b.category === p.category) - Number(a.category === p.category),
    )
    .slice(0, 4);
  return (
    <div className="wrap detail">
      <div className="crumb">
        <a href={url()}>Home</a> / <a href={url("shop")}>{p.category}</a> /{" "}
        {p.name}
      </div>
      <section className="single">
        <div>
          <button
            className="zoom"
            aria-label="Zoom image"
            onClick={() => modal.current?.showModal()}
          >
            <ZoomIn />
            <img src={img(photo)} alt={p.name} />
          </button>
          <dialog ref={modal} onClick={() => modal.current?.close()}>
            <button aria-label="Close image">
              <X />
            </button>
            <img src={img(photo)} alt={p.name} />
          </dialog>
          {p.photos.length > 1 && (
            <div className="thumbs">
              {p.photos.map((file, i) => (
                <button
                  key={file}
                  aria-label={"View photo " + (i + 1)}
                  aria-pressed={file === photo}
                  onClick={() => setPhoto(file)}
                >
                  <img src={img(file)} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div>
          <h1>{p.name}</h1>
          {rated ? (
            <p>
              Customer Review 5.00 <b className="stars">★★★★★</b>
            </p>
          ) : (
            <p>No reviews yet</p>
          )}
          <hr />
          <Price p={p} />
          <ul>
            <li>{p.detail}</li>
            <li>{p.category}</li>
            <li>
              {p.original > p.price
                ? `Save ${money(p.original - p.price)} per item`
                : "Use WELCOME35 for 35% off your first purchase"}
            </li>
          </ul>
          <form
            className="row"
            onSubmit={(e) => {
              e.preventDefault();
              add(p.slug, Number(count));
            }}
          >
            <input
              aria-label="Quantity"
              type="number"
              min="1"
              max="99"
              required
              value={count}
              onChange={(e) => setCount(e.target.value)}
            />
            <button className="btn">Add to cart</button>
          </form>
          <hr />
          <Share compact />
          <img width="270" src={img("Payment-Icon.png")} alt="Payment logos" />
        </div>
        <Benefits />
      </section>
      <div className="tabs">
        {[
          "Description",
          "Additional information",
          "Reviews (" + (rated ? 1 : 0) + ")",
        ].map((label, i) => (
          <button
            key={label}
            aria-pressed={tab === i}
            onClick={() => setTab(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="tabcontent">
        {tab === 0 ? (
          <>
            <h4>Description</h4>
            <img width="260" src={img(p.photos.at(-1)!)} alt={p.name} />
            <p>{p.detail}</p>
            <p>
              This item is part of the Medicashop {p.category.toLowerCase()}{" "}
              collection. Select a quantity and add it to your cart to compare
              the total with other products.
            </p>
            <p>
              Looking for another option? Browse the related products below or
              search the shop for a specific brand, size or pack.
            </p>
          </>
        ) : tab === 1 ? (
          <>
            <h4>Additional information</h4>
            <p>Category · {p.category}</p>
            <p>List price · {money(p.original)}</p>
            <p>{p.detail}</p>
          </>
        ) : (
          <>
            <h4>Reviews</h4>
            {rated ? (
              <p>★★★★★ · “The wide lid makes the jar easy to open.”</p>
            ) : (
              <p>There are no reviews yet.</p>
            )}
          </>
        )}
      </div>
      <h3 className="rule">Related Products</h3>
      <Grid items={related} />
    </div>
  );
}

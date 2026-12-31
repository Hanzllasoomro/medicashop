"use client";
import { useState, type FormEvent } from "react";
import { ShoppingBag, Barcode, LockKeyhole, Medal } from "lucide-react";
import { Banner } from "./shared";
import { img, url, money, productUrl } from "./data";
import { useStore, totals, lines, type Basket, type Order } from "./store";

function Empty({ summary = false }: { summary?: boolean }) {
  return (
    <section className="wrap space center">
      <h3>{summary ? "No demo orders yet" : "Your cart is empty"}</h3>
      <p>Add a product to try the demo checkout.</p>
      <a className="btn" href={url("shop")}>
        Browse shop
      </a>
    </section>
  );
}
function Coupon() {
  const { discount, update } = useStore();
  const [code, setCode] = useState(""),
    [error, setError] = useState(false);
  function apply() {
    if (discount) {
      update({ discount: false });
      setCode("");
      return;
    }
    const valid = code.trim().toUpperCase() === "WELCOME35";
    setError(!valid);
    if (valid) update({ discount: true });
  }
  return (
    <div className="panel">
      <div className="row coupon">
        <input
          aria-label="Coupon code"
          disabled={discount}
          placeholder="Coupon code"
          value={discount ? "WELCOME35" : code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              apply();
            }
          }}
        />
        <button type="button" className="btn" onClick={apply}>
          {discount ? "Remove coupon" : "Apply coupon"}
        </button>
      </div>
      {error && <p role="alert">Try WELCOME35 for 35% off.</p>}
    </div>
  );
}
function Breakdown({
  order,
  list = true,
}: {
  order: { items: Basket; discount: boolean };
  list?: boolean;
}) {
  const { subtotal, total, saving } = totals(order);
  return (
    <div className="breakdown">
      {list && (
        <>
          <div>
            <b>Product</b>
            <b>Subtotal</b>
          </div>
          {lines(order.items).map(({ product: p, count }) => (
            <div key={p.slug}>
              <a href={productUrl(p)}>
                {p.name} × {count}
              </a>
              <span>{money(p.price * count)}</span>
            </div>
          ))}
        </>
      )}
      <div>
        Subtotal <b>{money(subtotal)}</b>
      </div>
      {saving > 0 && (
        <div>
          WELCOME35 <b>−{money(saving)}</b>
        </div>
      )}
      <div>
        <b>Total</b>
        <b>{money(total)}</b>
      </div>
    </div>
  );
}
export function Cart() {
  const store = useStore(),
    { items, update } = store;
  const [draft, setDraft] = useState<Record<string, string>>({});
  const dirty = Object.keys(draft).length > 0;
  function save(e: FormEvent) {
    e.preventDefault();
    const next = { ...items };
    for (const [slug, count] of Object.entries(draft))
      next[slug] = Number(count);
    update({ items: next });
    setDraft({});
  }
  return (
    <>
      <Banner title="Your Cart" />
      {!lines(items).length ? (
        <Empty />
      ) : (
        <section className="wrap purchase cart">
          <div className="stack">
            <form className="panel" onSubmit={save}>
              <div className="cartline labels">
                <b>Product</b>
                <b>Price</b>
                <b>Quantity</b>
                <b>Subtotal</b>
              </div>
              {lines(items).map(({ product: p, count }) => (
                <div key={p.slug} className="cartline">
                  <div className="row">
                    <button
                      type="button"
                      aria-label={"Remove " + p.name}
                      onClick={() => {
                        const next = { ...items },
                          pending = { ...draft };
                        delete next[p.slug];
                        delete pending[p.slug];
                        setDraft(pending);
                        update({ items: next });
                      }}
                    >
                      ×
                    </button>
                    <img width="52" src={img(p.photos[0])} alt="" />
                    <a href={productUrl(p)}>{p.name}</a>
                  </div>
                  <span>{money(p.price)}</span>
                  <input
                    aria-label={"Quantity for " + p.name}
                    type="number"
                    min={1}
                    max={99}
                    required
                    value={draft[p.slug] ?? count}
                    onChange={(e) =>
                      setDraft({ ...draft, [p.slug]: e.target.value })
                    }
                  />
                  <span>{money(count * p.price)}</span>
                </div>
              ))}
              <button disabled={!dirty} className="btn large">
                Update cart
              </button>
            </form>
            <Coupon />
          </div>
          <aside className="panel">
            <h5>Cart Totals</h5>
            <Breakdown order={store} list={false} />
            {dirty ? (
              <p>Update your cart to continue.</p>
            ) : (
              <a className="btn wide" href={url("checkout")}>
                Proceed to Checkout
              </a>
            )}
          </aside>
        </section>
      )}
    </>
  );
}
const sample: Record<string, string> = {
  "First Name": "Alex",
  "Last Name": "Sample",
  "Company Name (optional)": "",
  "Country / Region": "Pakistan",
  "Street address": "12 Example Road",
  "Apartment (optional)": "",
  "Town / City": "Karachi",
  Province: "Sindh",
  "Postcode / ZIP": "74000",
  Phone: "00000000000",
  "Email Address": "alex@example.com",
};
function Billing() {
  return (
    <div className="form panel billing">
      <h5>Billing Details</h5>
      <p>Demo only. Use fictional details.</p>
      {Object.entries(sample).map(([label, value]) => (
        <label key={label}>
          {label}
          <input
            name={label}
            required={!label.includes("optional")}
            defaultValue={value}
            autoComplete="off"
            type={label === "Email Address" ? "email" : "text"}
          />
        </label>
      ))}
    </div>
  );
}
export function Checkout() {
  const store = useStore();
  const [show, setShow] = useState(false),
    [method, setMethod] = useState("Cash on delivery");
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const order: Order = {
      items: store.items,
      discount: store.discount,
      id: Date.now().toString().slice(-8),
      date: new Date().toLocaleDateString("en-US"),
      method,
    };
    sessionStorage.setItem(
      "medicashop-billing",
      JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
    );
    store.update({
      items: {},
      discount: false,
      orders: [order, ...store.orders],
    });
    location.href = url("purchase-summary");
  }
  return (
    <>
      <Banner title="Checkout" />
      {!lines(store.items).length ? (
        <Empty />
      ) : (
        <form className="wrap purchase" onSubmit={submit}>
          <div className="stack">
            <Billing />
            <label className="panel">
              Order Notes (optional)
              <textarea
                name="Order Notes"
                placeholder="Notes about your demo order"
              />
            </label>
          </div>
          <aside className="stack">
            <div className="panel">
              <h5>Your Order</h5>
              <Breakdown order={store} />
            </div>
            <button
              type="button"
              className="panel link"
              onClick={() => setShow(!show)}
            >
              Have a coupon? Click here to enter your code
            </button>
            {show && <Coupon />}
            <div className="panel">
              {["Check payments", "Cash on delivery"].map((m) => (
                <label className="radio" key={m}>
                  <input
                    type="radio"
                    name="payment"
                    value={m}
                    checked={method === m}
                    onChange={() => setMethod(m)}
                  />
                  {m}
                </label>
              ))}
              <hr />
              <p>
                {method === "Cash on delivery"
                  ? "Pay with cash upon delivery."
                  : "Pay by check on delivery."}{" "}
                This demo won’t charge you or ship an order.
              </p>
              <button className="btn wide">Place demo order</button>
            </div>
          </aside>
        </form>
      )}
    </>
  );
}
function SummaryContent({ orders }: { orders: Order[] }) {
  const id = new URLSearchParams(location.search).get("order");
  const order = orders.find((o) => o.id === id) || orders[0];
  const billing =
    order === orders[0]
      ? (JSON.parse(
          sessionStorage.getItem("medicashop-billing") || "{}",
        ) as Record<string, string>)
      : {};
  return (
    <section className="wrap summary panel">
      <h4>Thank you. Your demo order is complete.</h4>
      <div className="facts">
        {Object.entries({
          "Order Number": order.id,
          "Order Date": order.date,
          "Order Email": billing["Email Address"] || "Demo guest",
          "Order Total": money(totals(order).total),
          "Payment Method": order.method,
        }).map(([name, value]) => (
          <div key={name}>
            {name}
            <br />
            {value}
          </div>
        ))}
      </div>
      <p>This is a simulation. No order was sent or payment taken.</p>
      <h5>Order Details</h5>
      <Breakdown order={order} />
      <h5>Billing Details</h5>
      <p>
        {Object.values(billing).filter(Boolean).join(" · ") ||
          "Only the most recent sample billing details are retained."}
      </p>
      <button className="btn" onClick={() => window.print()}>
        Print receipt
      </button>{" "}
      <a href={url("my-account")}>My Account</a>
    </section>
  );
}
export function Summary() {
  const { orders, ready } = useStore();
  return ready && orders.length ? (
    <SummaryContent orders={orders} />
  ) : (
    <Empty summary />
  );
}
export function Login() {
  const { update } = useStore();
  const [help, setHelp] = useState(false);
  return (
    <section className="pattern">
      <div className="wrap pair space login">
        <div className="panel">
          <img src={img("Lauch.png")} alt="" />
          <p>
            <ShoppingBag /> Checkout faster with sample addresses
          </p>
          <p>
            <Barcode /> Track orders and view purchase history
          </p>
          <p>
            <LockKeyhole /> Explore simulated payments
          </p>
          <p>
            <Medal /> Try membership discounts
          </p>
        </div>
        <form
          className="panel form"
          onSubmit={(e) => {
            e.preventDefault();
            update({ profile: "Alex Sample" });
            location.href = url("my-account");
          }}
        >
          <h3>Welcome back</h3>
          <label>
            Demo username
            <input readOnly value="demo" />
          </label>
          <label>
            Sample password
            <input readOnly value="••••••••" />
          </label>
          <span>Preview account · This tab only</span>
          <button className="btn">Log in to demo</button>
          <button type="button" className="link" onClick={() => setHelp(!help)}>
            Lost your password?
          </button>
          {help && (
            <p>Use the prefilled demo account. No real password is needed.</p>
          )}
        </form>
      </div>
    </section>
  );
}
export function Account() {
  const { orders, profile, update } = useStore();
  const [tab, setTab] = useState("Dashboard"),
    [saved, setSaved] = useState(false);
  return (
    <>
      <Banner title="My Account" />
      <section className="wrap account">
        <aside>
          {[
            "Dashboard",
            "Orders",
            "Subscriptions",
            "Downloads",
            "Addresses",
            "Account Details",
            "Logout",
          ].map((name) => (
            <button
              className={name === tab ? "selected" : ""}
              key={name}
              onClick={() => {
                if (name === "Logout") {
                  update({
                    profile: "",
                    orders: [],
                    items: {},
                    discount: false,
                  });
                  sessionStorage.removeItem("medicashop-billing");
                  location.href = url("login");
                } else {
                  setTab(name);
                  setSaved(false);
                }
              }}
            >
              {name}
            </button>
          ))}
        </aside>
        <div>
          {tab === "Dashboard" ? (
            <>
              <h5>Hello {profile || "Guest"}</h5>
              <p>
                From your account dashboard you can view recent demo orders,
                check the sample address and edit your display name. This
                preview lasts for the current tab.
              </p>
              {!profile && (
                <a className="btn" href={url("login")}>
                  Log in to demo
                </a>
              )}
            </>
          ) : tab === "Orders" || tab === "Downloads" ? (
            <>
              <h4>{tab}</h4>
              {!orders.length && <p>No demo orders yet.</p>}
              {orders.map((o) => (
                <p key={o.id}>
                  <a
                    className="link"
                    href={url("purchase-summary") + "?order=" + o.id}
                  >
                    {tab === "Downloads" ? "Printable receipt" : "Order"} #
                    {o.id} · {money(totals(o).total)}
                  </a>
                </p>
              ))}
            </>
          ) : tab === "Subscriptions" ? (
            <p>
              No active subscriptions. Visit the newsletter form below to draft
              a request.
            </p>
          ) : tab === "Addresses" ? (
            <>
              <h4>Sample billing address</h4>
              <p>12 Example Road, Karachi, Sindh 74000, Pakistan</p>
              <p>You can change the sample billing information at checkout.</p>
            </>
          ) : (
            <form
              className="form"
              onSubmit={(e) => {
                e.preventDefault();
                update({
                  profile: String(new FormData(e.currentTarget).get("name")),
                });
                setSaved(true);
              }}
            >
              <label>
                Demo display name
                <input required name="name" defaultValue={profile || "Guest"} />
              </label>
              <button className="btn">Save changes</button>
              {saved && "Saved for this session."}
            </form>
          )}
        </div>
      </section>
    </>
  );
}
